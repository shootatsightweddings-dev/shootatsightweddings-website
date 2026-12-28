// Writes .br and .gz copies of the built JS and CSS next to the originals.
// Served by backend/src/middlewares/compressedAssets.js. Runs after vite build.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, gzipSync } from 'node:zlib';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../dist/assets');
let before = 0;
let after = 0;
for (const name of readdirSync(dir).filter((f) => /\.(js|css)$/.test(f))) {
  const file = path.join(dir, name);
  const source = readFileSync(file);
  const br = brotliCompressSync(source); // default quality is the highest (11)
  writeFileSync(`${file}.br`, br);
  writeFileSync(`${file}.gz`, gzipSync(source, { level: 9 }));
  before += source.length;
  after += br.length;
}
console.log(`[compress] JS and CSS: ${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB`);
