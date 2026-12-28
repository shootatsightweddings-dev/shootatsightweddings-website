// Smaller copies of the site's photos, made on demand:
//   GET /photo/<width>/<original path>   e.g. /photo/800/ragini/_I3A6607.webp
//
// Pages list these in srcset (frontend/src/utils/photo.js), so a phone gets a
// phone-sized photo instead of the 2000-5000px original. The original files
// and addresses never change: lightboxes, sharing and Google Images use them.
//
// Each copy is made once and kept in backend/image-cache (safe to delete; it
// is rebuilt as needed). The name includes the original's date and size, so
// replacing a photo makes a new copy. If a copy can't be made, the visitor is
// sent to the original.

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Must match PHOTO_WIDTHS in frontend/src/utils/photo.js. A fixed list also
// limits how many copies one photo can produce.
const WIDTHS = new Set([480, 640, 800, 1200, 1800]);
const QUALITY = 80;
const MAX_PARALLEL = 2; // keep the server responsive while copies are made
const PHOTO = /\.(webp|jpe?g|png)$/i;

const createResizedImages = ({ mediaDir, uploadsDir, cacheDir, disabled = false }) => {
  const inProgress = new Map();
  const waiting = [];
  let active = 0;

  const withSlot = async (job) => {
    if (active >= MAX_PARALLEL) await new Promise((resolve) => { waiting.push(resolve); });
    else active += 1;
    try {
      return await job();
    } finally {
      // Hand the slot to the next in line, or free it.
      if (waiting.length) waiting.shift()();
      else active -= 1;
    }
  };

  const findOriginal = (segments) => {
    const uploaded = segments[0] === 'uploads';
    const root = path.resolve(uploaded ? uploadsDir : mediaDir);
    const file = path.resolve(root, ...(uploaded ? segments.slice(1) : segments));
    return file.startsWith(root + path.sep) ? file : null;
  };

  const make = async (original, width, target) => {
    await fs.promises.mkdir(cacheDir, { recursive: true });
    const temp = `${target}.${process.pid}.tmp`;
    try {
      await sharp(original).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(temp);
      await fs.promises.rename(temp, target);
    } catch (err) {
      await fs.promises.rm(temp, { force: true });
      throw err;
    }
  };

  return async (req, res) => {
    const width = Number(req.params.width);
    const segments = [].concat(req.params.splat || []);
    const unsafe = segments.some((s) => !s || s.startsWith('.') || /[\\/\0:]/.test(s));
    if (!WIDTHS.has(width) || !segments.length || unsafe || !PHOTO.test(segments.at(-1))) {
      return res.status(404).send('Not Found');
    }
    const sendOriginal = () => {
      res.setHeader('Cache-Control', 'no-cache');
      res.redirect(302, `/${segments.map(encodeURIComponent).join('/')}`);
    };
    if (disabled) return sendOriginal();

    try {
      const original = findOriginal(segments);
      if (!original) return res.status(404).send('Not Found');
      const { mtimeMs, size } = await fs.promises.stat(original);
      const key = crypto.createHash('sha1').update([original, mtimeMs, size, width, QUALITY].join('|')).digest('hex');
      const target = path.join(cacheDir, `${key}.webp`);
      if (!fs.existsSync(target)) {
        if (!inProgress.has(key)) {
          inProgress.set(key, withSlot(() => make(original, width, target)).finally(() => inProgress.delete(key)));
        }
        await inProgress.get(key);
      }
      res.setHeader('Cache-Control', 'public, max-age=604800');
      return res.type('webp').sendFile(target);
    } catch (err) {
      if (err.code !== 'ENOENT') console.error('[photo]', segments.join('/'), err.message);
      return sendOriginal();
    }
  };
};

module.exports = { createResizedImages, WIDTHS };
