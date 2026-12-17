// Shrinks the heaviest homepage photos on the server. Run by the manual
// "Optimize images" workflow, from the backend folder, with the script piped
// to `node -`. Same file names and formats, so no links change.
//   - originals are copied to $BACKUP_DIR first (never overwritten)
//   - a file is replaced only if the new one is at least 15% smaller
//   - DRY_RUN=1 only reports what would happen
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const MEDIA = path.join(process.cwd(), 'media');
const BACKUP = process.env.BACKUP_DIR || '/root/media-originals';
const DRY = process.env.DRY_RUN !== '0';
const MAX_WIDTH = 2000;
const QUALITY = 78;

const FILES = [
  'aishwarya and akshay/KRP_8213.webp',
  'NAVEEN AND KATE/SYD08292.webp',
  '4 RAGHUDIXITH AND VARIJASHREE_WEBP/NGD_6702.webp',
  'shoot-sight-latest-images/KRP_9557.jpg.webp',
  'NAVEEN AND KATE/SYD08467.webp',
  '71daa1fa-718d-4464-b2d7-d3e558fb5f43.webp',
];

(async () => {
  console.log(DRY ? 'DRY RUN: nothing will be changed' : 'LIVE RUN');
  let before = 0;
  let after = 0;
  for (const rel of FILES) {
    const file = path.join(MEDIA, rel);
    if (!path.resolve(file).startsWith(path.resolve(MEDIA) + path.sep) || !fs.existsSync(file)) {
      console.log(`skip (not found): ${rel}`);
      continue;
    }
    const original = fs.readFileSync(file);
    const meta = await sharp(original).metadata();
    const out = await sharp(original)
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toBuffer();
    const saved = 1 - out.length / original.length;
    const line = `${rel}: ${meta.width}x${meta.height}, ${(original.length / 1024).toFixed(0)} KB -> ${(out.length / 1024).toFixed(0)} KB (${(saved * 100).toFixed(0)}% smaller)`;
    if (saved < 0.15) {
      console.log(`keep  ${line}`);
      continue;
    }
    console.log(`${DRY ? 'would replace' : 'replace'} ${line}`);
    before += original.length;
    after += out.length;
    if (DRY) continue;
    const backup = path.join(BACKUP, rel);
    fs.mkdirSync(path.dirname(backup), { recursive: true });
    if (!fs.existsSync(backup)) fs.writeFileSync(backup, original);
    const tmp = `${file}.tmp-optimize`;
    fs.writeFileSync(tmp, out);
    fs.renameSync(tmp, file);
  }
  console.log(`total: ${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB`);
})().catch((err) => { console.error(err); process.exit(1); });
