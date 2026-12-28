const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const express = require('express');
const sharp = require('sharp');
const { createResizedImages, WIDTHS } = require('../src/middlewares/resizedImages');
const compressedAssets = require('../src/middlewares/compressedAssets');

const REPO = path.join(__dirname, '../..');
let dir;
let server;
let base;

test.before(async () => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'speed-test-'));
  for (const d of ['media/a & b', 'uploads', 'dist/assets']) fs.mkdirSync(path.join(dir, d), { recursive: true });
  const picture = (width, height) => sharp({ create: { width, height, channels: 3, background: '#884422' } }).webp().toBuffer();
  fs.writeFileSync(path.join(dir, 'media/a & b/big (1).jpg.webp'), await picture(2000, 1000));
  fs.writeFileSync(path.join(dir, 'uploads/small.webp'), await picture(300, 200));
  fs.writeFileSync(path.join(dir, 'media/broken.webp'), 'not a picture');
  fs.writeFileSync(path.join(dir, 'secret.webp'), 'secret');
  fs.writeFileSync(path.join(dir, 'dist/assets/index-abc.js'), 'plain');
  fs.writeFileSync(path.join(dir, 'dist/assets/index-abc.js.br'), 'br-bytes');
  fs.writeFileSync(path.join(dir, 'dist/assets/index-abc.js.gz'), 'gz-bytes');

  const app = express();
  const dirs = { mediaDir: path.join(dir, 'media'), uploadsDir: path.join(dir, 'uploads'), cacheDir: path.join(dir, 'cache') };
  app.get('/photo/:width/*splat', createResizedImages(dirs));
  app.get('/off/:width/*splat', createResizedImages({ ...dirs, disabled: true }));
  app.use(compressedAssets(path.join(dir, 'dist')));
  app.use(express.static(path.join(dir, 'dist')));
  await new Promise((resolve) => { server = app.listen(0, resolve); });
  base = `http://127.0.0.1:${server.address().port}`;
});

test.after(() => {
  server.close();
  sharp.cache(false);
  fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
});

const get = (url, headers) => fetch(base + url, { redirect: 'manual', headers });
const sizeOf = async (res) => sharp(Buffer.from(await res.arrayBuffer())).metadata();

test('photos are resized, cached and never enlarged', async () => {
  const url = '/photo/800/a%20%26%20b/big%20(1).jpg.webp';
  const both = await Promise.all([get(url), get(url)]);
  for (const res of both) {
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('content-type'), 'image/webp');
    assert.match(res.headers.get('cache-control'), /max-age=604800/);
    assert.equal((await sizeOf(res)).width, 800);
  }
  assert.equal(fs.readdirSync(path.join(dir, 'cache')).length, 1);
  assert.equal((await sizeOf(await get('/photo/800/uploads/small.webp'))).width, 300);
});

test('photos that cannot be resized fall back to the original', async () => {
  for (const [url, original] of [
    ['/photo/800/broken.webp', '/broken.webp'],
    ['/photo/800/missing%20one.webp', '/missing%20one.webp'],
    ['/off/800/a%20%26%20b/big%20(1).jpg.webp', '/a%20%26%20b/big%20(1).jpg.webp'],
  ]) {
    const res = await get(url);
    assert.equal(res.status, 302, url);
    assert.equal(res.headers.get('location'), original);
  }
});

test('other sizes, file types and folders are refused', async () => {
  for (const url of [
    '/photo/801/broken.webp', '/photo/800/notes.txt',
    '/photo/800/..%2Fsecret.webp', '/photo/800/%2e%2e%2fsecret.webp', '/photo/800/uploads/..%5C..%5Csecret.webp',
    '/photo/800/.hidden.webp', '/photo/800//evil.example/x.webp',
  ]) assert.equal((await get(url)).status, 404, url);
});

test('JS is sent compressed only to browsers that accept it', async () => {
  const http = require('node:http');
  const raw = (encoding) => new Promise((resolve, reject) => {
    http.get(`${base}/assets/index-abc.js`, { headers: encoding ? { 'Accept-Encoding': encoding } : {} }, (res) => {
      let body = '';
      res.on('data', (d) => { body += d; });
      res.on('end', () => resolve({ body, headers: res.headers }));
    }).on('error', reject);
  });
  const br = await raw('gzip, deflate, br');
  assert.equal(br.body, 'br-bytes');
  assert.equal(br.headers['content-encoding'], 'br');
  assert.match(br.headers['content-type'], /^text\/javascript/);
  assert.match(br.headers['cache-control'], /immutable/);
  assert.match(br.headers.vary, /Accept-Encoding/);
  assert.equal((await raw('gzip')).body, 'gz-bytes');
  const plain = await raw();
  assert.equal(plain.body, 'plain');
  assert.equal(plain.headers['content-encoding'], undefined);
});

test('the page and the server agree on photo sizes and addresses', async () => {
  const { PHOTO_WIDTHS, photo, photoAt } = await import(pathToFileURL(path.join(REPO, 'frontend/src/utils/photo.js')));
  assert.deepEqual(PHOTO_WIDTHS, [...WIDTHS]);
  const { srcSet, src } = photo('https://www.shootatsightweddings.com/A%20%26%20B/x (1), y.webp', '50vw');
  assert.equal(src, 'https://www.shootatsightweddings.com/A%20%26%20B/x (1), y.webp');
  assert.ok(srcSet.startsWith('/photo/480/A%20%26%20B/x%20(1)%2C%20y.webp 480w, '));
  for (const other of ['https://img.youtube.com/a.webp', '//evil.example/a.webp', '/icon.svg', 'data:image/png;base64,x', undefined]) {
    assert.deepEqual(photo(other), { src: other });
    assert.equal(photoAt(other, 800), other);
  }
});

test('tracking tags are never written into the page or run during the build', () => {
  const html = fs.readFileSync(path.join(REPO, 'frontend/index.html'), 'utf8');
  assert.doesNotMatch(html, /<script[^>]+src="https?:/);
  const loader = html.slice(html.indexOf('function start()') - 700);
  assert.ok(loader.indexOf('if (window.__PRERENDER__) return;') < loader.indexOf('googletagmanager.com/gtag/js'));
  for (const id of ['G-V25HW3VSXB', 'AW-18456408306', 'yugmn0qlui', '0PzNs/z3wYbQJB3JveN0xQ']) assert.ok(html.includes(id), id);
});
