// Compresses the two homepage videos on the server. Run by the manual
// "Optimize videos" workflow, from the backend folder, with the script piped
// to `node -`. Same file names, so no links or site settings change.
//   - originals are copied to $BACKUP_DIR first (never overwritten)
//   - a video is replaced only if the new one is at least 25% smaller and has
//     the same length
//   - an already compressed video is skipped, so it can't lose quality twice
//   - DRY_RUN=1 makes the smaller copy, reports its size and deletes it
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const MEDIA = path.join(process.cwd(), 'media');
const BACKUP = process.env.BACKUP_DIR || '/root/media-originals';
const DRY = process.env.DRY_RUN !== '0';

// Bitrate caps chosen by comparing against the originals (Dec 2026):
// structural similarity 0.99 for the teaser, 0.97 for the phone reel.
const FILES = [
  { rel: 'Naveen & Kate 4K Teaser.mp4', maxrate: '2500k', bufsize: '5000k', audio: '128k' },
  { rel: 'Low Bitrate.mp4', maxrate: '1500k', bufsize: '3000k', audio: '96k' },
];

const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;
const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  if (r.error) throw r.error;
  if (r.status !== 0) throw new Error(`${cmd} failed: ${(r.stderr || '').trim().slice(-500)}`);
  return r.stdout;
};
const seconds = (file) => Number(run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]));

console.log(DRY ? 'DRY RUN: nothing will be changed' : 'LIVE RUN');
let failed = false;
for (const { rel, maxrate, bufsize, audio } of FILES) {
  const file = path.join(MEDIA, rel);
  if (!fs.existsSync(file)) { console.log(`skip (not found): ${rel}`); continue; }
  const backup = path.join(BACKUP, rel);
  if (fs.existsSync(backup)) { console.log(`skip (already compressed, original in ${backup}): ${rel}`); continue; }
  // Same folder, so the final rename is instant and never half-written.
  const temp = path.join(MEDIA, `.optimize-${process.pid}.mp4`);
  try {
    // nice: lowest priority, so the website stays responsive meanwhile.
    run('nice', ['-n', '19', 'ffmpeg', '-v', 'error', '-nostdin', '-y', '-i', file,
      '-map', '0:v:0', '-map', '0:a:0?', '-map_metadata', '-1',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-maxrate', maxrate, '-bufsize', bufsize, '-pix_fmt', 'yuv420p',
      '-c:a', 'aac', '-b:a', audio, '-movflags', '+faststart', temp]);
    const before = fs.statSync(file).size;
    const after = fs.statSync(temp).size;
    const line = `${rel}: ${mb(before)} -> ${mb(after)} (${((1 - after / before) * 100).toFixed(0)}% smaller)`;
    if (Math.abs(seconds(file) - seconds(temp)) > 0.5) throw new Error('the compressed copy has a different length');
    if (after > before * 0.75) { console.log(`keep  ${line}`); continue; }
    console.log(`${DRY ? 'would replace' : 'replace'} ${line}`);
    if (DRY) continue;
    fs.mkdirSync(path.dirname(backup), { recursive: true });
    fs.copyFileSync(file, `${backup}.part`);
    fs.renameSync(`${backup}.part`, backup);
    fs.chmodSync(temp, fs.statSync(file).mode);
    fs.renameSync(temp, file);
  } catch (err) {
    failed = true;
    console.error(`FAILED (left unchanged) ${rel}: ${err.message}`);
  } finally {
    fs.rmSync(temp, { force: true });
  }
}
if (failed) process.exit(1);
