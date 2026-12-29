// Prerenders every public route to static HTML after `vite build`.
//
// Why this exists: this is a client-side-only React SPA. Without this step,
// every route served the *same* empty `<div id="root"></div>` shell to any
// crawler that doesn't execute JavaScript (GPTBot, ClaudeBot, PerplexityBot,
// CCBot, Applebot, Amazonbot, and inconsistently Bing) — see the Sept 2026
// SEO/AEO/GEO audit, finding #1. Real browsers still hydrate normally; this
// only changes what the *first* HTML response contains.
//
// How it works: boots the actual production Express server (same server.js
// that runs in deployment, so API calls resolve exactly like production),
// then uses a headless browser to visit each route, waits for useSEO's
// effect + data fetches to settle, and writes the final DOM out as
// dist/<route>/index.html. express.static then serves these directly
// (directory-with-index-file resolution), so no server.js route changes are
// needed for GETs to work — see server.js for the real-404 fallback logic.
//
// Run via `npm run build` (postbuild-style chain in package.json). Requires
// `vite build` to have already produced dist/.

import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { shootPath } from '../src/utils/shootPath.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIR = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(FRONTEND_DIR, '..');
const DIST_DIR = path.join(FRONTEND_DIR, 'dist');
const BACKEND_DIR = path.join(REPO_ROOT, 'backend');

const SITE_URL = 'https://www.shootatsightweddings.com';
const PORT = process.env.PRERENDER_PORT || 5099;
const BASE_URL = `http://localhost:${PORT}`;

// SEO landing pages: always prerendered; listed in the sitemap only once
// published ("public": true in landingPageRoutes.json).
const LANDING = JSON.parse(readFileSync(path.join(__dirname, '../src/data/landingPageRoutes.json'), 'utf8'));

// Pages that now 301 to another page: not prerendered or listed in the sitemap.
const MERGED = JSON.parse(readFileSync(path.join(__dirname, '../src/data/mergedPages.json'), 'utf8'));

const STATIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/portfolio', changefreq: 'weekly', priority: '0.9' },
  { path: '/portfolio/wedding', changefreq: 'weekly', priority: '0.8' },
  { path: '/portfolio/pre-wedding', changefreq: 'weekly', priority: '0.8' },
  { path: '/films', changefreq: 'monthly', priority: '0.7' },
  { path: '/services', changefreq: 'monthly', priority: '0.8' },
  { path: '/locations', changefreq: 'monthly', priority: '0.8' },
  { path: '/faq', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact', changefreq: 'monthly', priority: '0.6' },
  { path: '/blog', changefreq: 'weekly', priority: '0.6' },
  ...LANDING.routes.map((p) => ({ path: p, changefreq: 'monthly', priority: '0.9', sitemap: LANDING.public === true })),
];

// Deliberately excluded from prerendering, the sitemap, and robots.txt:
// /admin, /admin/login, /admin/dashboard, /blog/admin-login (noindex, and
// disallowed in public/robots.txt).

function waitForServer(url, timeoutMs = 45000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const attempt = async () => {
      try {
        const res = await fetch(url);
        if (res.ok || res.status === 404) return resolve();
      } catch {
        // server not up yet
      }
      if (Date.now() - start > timeoutMs) return reject(new Error(`Timed out waiting for ${url}`));
      setTimeout(attempt, 300);
    };
    attempt();
  });
}

async function getShootSlugs() {
  try {
    const res = await fetch(`${BASE_URL}/api/shoots`);
    const data = await res.json();
    if (data.success && Array.isArray(data.data)) {
      return data.data.map((s) => ({ slug: s.slug, category: s.category, updatedAt: s.updatedAt }));
    }
  } catch (err) {
    console.warn('[prerender] Could not fetch /api/shoots, falling back to shoots-db.json:', err.message);
  }
  try {
    const local = JSON.parse(readFileSync(path.join(BACKEND_DIR, 'shoots-db.json'), 'utf8'));
    return local.map((s) => ({ slug: s.slug, category: s.category, updatedAt: s.updatedAt }));
  } catch {
    return [];
  }
}

const LOCAL_BLOG_SLUGS = [
  'finding-the-light-in-candid-moments',
  'how-to-stay-natural-on-camera-5-essential-tips',
  'behind-the-lens-designing-your-pre-wedding-moodboard',
  'misty-mountains-capturing-love-in-ootys-valleys',
];

async function getBlogSlugs() {
  // Always include the 4 hardcoded articles (frontend/src/data/localBlogPosts.js)
  // regardless of CMS state, plus whatever's published in the DB.
  const slugs = LOCAL_BLOG_SLUGS.map((slug) => ({ slug, updatedAt: undefined }));
  try {
    const res = await fetch(`${BASE_URL}/api/blogs?limit=50`);
    const data = await res.json();
    if (data.success && Array.isArray(data.blogs)) {
      data.blogs.forEach((b) => slugs.push({ slug: b.slug, updatedAt: b.updatedAt }));
    }
  } catch (err) {
    console.warn('[prerender] Could not fetch /api/blogs (CMS posts skipped):', err.message);
  }
  return slugs;
}

function routeToDistFile(routePath) {
  if (routePath === '/') return path.join(DIST_DIR, 'index.html');
  const trimmed = routePath.replace(/^\/|\/$/g, '');
  return path.join(DIST_DIR, trimmed, 'index.html');
}

async function prerenderRoute(page, routePath) {
  const url = `${BASE_URL}${routePath}`;
  // networkidle everywhere except the homepage: some pages (e.g. the
  // wedding gallery) classify each shoot by loading its hero image
  // client-side before rendering cards, so snapshotting before those
  // requests finish captures an empty grid. The homepage's looping
  // autoplay hero video is the one page where network never truly goes
  // idle, so it falls back to 'load' plus a longer fixed settle instead.
  const isHomepage = routePath === '/';
  await page.goto(url, {
    waitUntil: isHomepage ? 'load' : 'networkidle',
    timeout: 30000,
  });
  // Extra settle time for GSAP/useEffect-driven content, the useSiteConfig
  // and useSEO fetch/effect calls, and useSEO's head mutations to finish.
  await page.waitForTimeout(isHomepage ? 4000 : 1500);

  const html = await page.content();
  const outFile = routeToDistFile(routePath);
  mkdirSync(path.dirname(outFile), { recursive: true });
  writeFileSync(outFile, html, 'utf8');
  return html;
}

// Title and description of a rendered page, for llms.txt.
const decodeEntities = (v) => v.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
function pageMeta(html) {
  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? '';
  const description = html.match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? '';
  return { title: decodeEntities(title).trim(), description: decodeEntities(description).trim() };
}

// llms.txt (https://llmstxt.org): a plain summary of the site and its public
// pages for AI assistants, built from the same routes as the sitemap.
function buildLlmsTxt(routes) {
  const groups = [
    ['Main pages', (p) => !/^\/(portfolio|blog|services|locations)\//.test(p)],
    ['Services and locations', (p) => /^\/(services|locations)\//.test(p)],
    ['Real weddings and shoots', (p) => p.startsWith('/portfolio/')],
    ['Blog', (p) => p.startsWith('/blog/')],
  ];
  const line = (r) => `- [${(r.meta?.title || r.path).replace(/ \| Shoot At Sight.*$/, '')}](${SITE_URL}${r.path})${r.meta?.description ? `: ${r.meta.description}` : ''}`;
  const sections = groups.map(([name, test]) => {
    const items = routes.filter((r) => test(r.path));
    return items.length ? `## ${name}\n\n${items.map(line).join('\n')}\n` : '';
  }).filter(Boolean);
  return `# Shoot At Sight Weddings

> Wedding photography and film studio in Bengaluru (Bangalore), India, led by founder Pavithra. Candid and editorial wedding photography, cinematic wedding films, pre-wedding shoots and drone coverage, in Bangalore, across India and abroad. Rated 5.0 by 83 couples on WedMeGood. Packages: ₹75,000 (one day), ₹1.3 lakh and ₹1.7 lakh (main package).

- Studio: #7, Sindhoor, 2nd Cross Rd, Venugopal Reddy Layout, Arekere, Bengaluru, Karnataka 560076
- Phone: +91 99002 33338
- Email: connect@shootatsightweddings.com
- Website: ${SITE_URL}/

## Key facts

- Founded: 2021, in Bengaluru
- Founder and lead photographer: Pavithra
- Weddings covered: 250+
- Rating: 5.0 from 83 couples on WedMeGood
- Services: candid and editorial wedding photography, cinematic wedding films (about 5–7 minutes), drone coverage where airspace and the venue allow it, pre-wedding shoots, wedding albums (extra charge)
- Team on the day (main package): two photographers, two videographers and a director
- One-day wedding package, ₹75,000: 7–8 hours of coverage on one day by one photographer and one videographer, with the same deliverables as the main package
- Affordable wedding package, ₹1.3 lakh: 2 days (muhurtham and reception), all raw images, the best 80 edited photos in 5–6 working days, 400–800 edited photos in 15–20 working days, one cinematic film and one reel; the couple provides a 1 TB SSD
- Main wedding package, ₹1.7 lakh: 2 days (muhurtham and reception), 800 colour-corrected photos, all raw images, one cinematic film, one reel and an online gallery with photo recognition
- Album: not included in any package; charged separately
- Payment terms: 30% at booking, 60% on the event day, 10% before delivery
- Delivery (main package): the first 150 of the 800 photos in 5 to 6 working days; all photos, the film and the reel within 45 to 50 days
- Pre-wedding shoots: booked on their own or with a wedding package; in Bangalore (Cubbon Park, Lalbagh, Nandi Hills and more), Mysore, Ooty, and abroad in Paris, Dubai and Europe
- Where we work: Bangalore, Udupi, Hyderabad, Mysore, Chennai and across India; abroad in Paris, Dubai, Europe and Sydney
- Bangalore venues in the portfolio: Tridalam Resort, Vara The Pavilion (Yelahanka), Royalton Leisure and Happy Retreats KAI
- Studio hours: every day, 11:00 am to 6:00 pm (IST); call or WhatsApp +91 99002 33338

${sections.join('\n')}`;
}

const xmlEscape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Photos shown on a page, for the image sitemap: this site's own JPEG/PNG/WebP
// files only (no icons or SVGs), as absolute URLs, at most 1,000 per page.
function pageImages(html) {
  const found = new Set();
  for (const match of html.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/gi)) {
    let src = match[1].replace(/&amp;/g, '&');
    if (src.startsWith('/') && !src.startsWith('//')) src = `${SITE_URL}${src}`;
    let url;
    try { url = new URL(src); } catch { continue; }
    if (url.origin !== SITE_URL || !/\.(jpe?g|png|webp)$/i.test(url.pathname) || /logo/i.test(url.pathname)) continue;
    found.add(url.href);
    if (found.size >= 1000) break;
  }
  return [...found];
}

function buildSitemap(entries) {
  const now = new Date().toISOString();
  const urls = entries
    .map(({ path: p, changefreq, priority, lastmod, images = [] }) => `  <url>
    <loc>${SITE_URL}${p}</loc>
    <lastmod>${lastmod || now}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${images.map((src) => `
    <image:image><image:loc>${xmlEscape(src)}</image:loc></image:image>`).join('')}
  </url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
}

async function main() {
  if (!existsSync(DIST_DIR)) {
    console.error('[prerender] dist/ not found — run `vite build` first.');
    process.exit(1);
  }

  // Keep a clean copy of Vite's empty app shell before the homepage snapshot
  // overwrites dist/index.html. The server falls back to shell.html for any
  // route without its own snapshot; falling back to the homepage snapshot made
  // every such page load the homepage's autoplaying 4K hero video first, which
  // could keep the network busy past the prerender timeout.
  const shellFile = path.join(DIST_DIR, 'shell.html');
  if (!existsSync(shellFile)) copyFileSync(path.join(DIST_DIR, 'index.html'), shellFile);

  console.log(`[prerender] Starting production server on port ${PORT}...`);
  const server = spawn(process.execPath, ['server.js'], {
    cwd: BACKEND_DIR,
    env: { ...process.env, NODE_ENV: 'production', PORT: String(PORT), DISABLE_VIDEO_JOBS: '1', DISABLE_IMAGE_RESIZE: '1' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  server.stdout.on('data', (d) => process.stdout.write(`[server] ${d}`));
  server.stderr.on('data', (d) => process.stderr.write(`[server] ${d}`));

  let browser;
  try {
    await waitForServer(`${BASE_URL}/api/health`);
    console.log('[prerender] Server is up.');

    const shoots = await getShootSlugs();
    console.log(`[prerender] Found ${shoots.length} shoot(s) to prerender.`);
    const blogPosts = await getBlogSlugs();
    console.log(`[prerender] Found ${blogPosts.length} blog post(s) to prerender.`);

    const pageResponse = await fetch(`${BASE_URL}/api/pages`);
    if (!pageResponse.ok) throw new Error('Could not enumerate published service and location pages');
    const { pages: contentPages = [] } = await pageResponse.json();
    const dynamicRoutes = [
      ...contentPages.map(page=>({path:`/${page.kind === 'service' ? 'services' : 'locations'}/${page.slug}`,changefreq:'monthly',priority:'0.7',lastmod:page.updatedAt})).filter(route=>!MERGED[route.path]),
      ...shoots.map((s) => ({
        path: shootPath(s),
        changefreq: 'monthly',
        priority: '0.6',
        lastmod: s.updatedAt,
      })),
      ...blogPosts.map((b) => ({
        path: `/blog/${b.slug}`,
        changefreq: 'monthly',
        priority: '0.5',
        lastmod: b.updatedAt,
      })),
    ];

    const allRoutes = [...new Map([...STATIC_ROUTES, ...dynamicRoutes].map(route=>[route.path,route])).values()];

    browser = await chromium.launch();
    const context = await browser.newContext();
    // Lets components leave out what a static snapshot should not ship
    // (e.g. Hero's video address, so phones don't fetch the desktop video).
    await context.addInitScript(() => { window.__PRERENDER__ = true; });
    let page = await context.newPage();

    // The server's outbound connection occasionally stalls, so a page can
    // time out waiting for network idle even though nothing is wrong with
    // it. Retry each page up to MAX_ATTEMPTS times in a fresh tab before
    // treating it as a real failure.
    const MAX_ATTEMPTS = 3;
    const failures = [];
    for (const route of allRoutes) {
      process.stdout.write(`[prerender] ${route.path} ... `);
      for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
        try {
          const html = await prerenderRoute(page, route.path);
          route.images = pageImages(html);
          route.meta = pageMeta(html);
          const hasH1 = /<h1[\s>]/i.test(html);
          console.log(`ok (${(html.length / 1024).toFixed(0)} KiB, h1: ${hasH1 ? 'yes' : 'NO'})${attempt > 1 ? ` on attempt ${attempt}` : ''}`);
          break;
        } catch (err) {
          await page.close().catch(() => {});
          page = await context.newPage();
          if (attempt === MAX_ATTEMPTS) {
            console.log(`FAILED after ${MAX_ATTEMPTS} attempts: ${err.message}`);
            failures.push(route.path);
          } else {
            process.stdout.write(`timed out (attempt ${attempt}), retrying ... `);
          }
        }
      }
    }

    if (failures.length) throw new Error(`Prerender failed for: ${failures.join(', ')}`);
    const sitemapRoutes = allRoutes.filter((route) => route.sitemap !== false);
    const sitemapXml = buildSitemap(sitemapRoutes);
    writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
    console.log(`[prerender] Wrote sitemap.xml with ${sitemapRoutes.length} URLs (${allRoutes.length - sitemapRoutes.length} unlisted).`);

    writeFileSync(path.join(DIST_DIR, 'llms.txt'), buildLlmsTxt(sitemapRoutes), 'utf8');
    console.log('[prerender] Wrote llms.txt.');

    const manifest = allRoutes.map((r) => r.path);
    writeFileSync(path.join(DIST_DIR, 'route-manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  } finally {
    if (browser) await browser.close();
    server.kill();
  }

  console.log('[prerender] Done.');
}

main().catch((err) => {
  console.error('[prerender] Fatal error:', err);
  process.exit(1);
});
