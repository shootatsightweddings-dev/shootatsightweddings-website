// Lets the browser pick a photo size that fits the screen, instead of always
// downloading the full original. Usage: <img {...photo(src, '50vw')} alt="..." />
// `sizes` is how wide the photo is shown. The smaller copies are made by
// backend/src/middlewares/resizedImages.js; keep the widths the same there.

const SITE = 'https://www.shootatsightweddings.com';
export const PHOTO_WIDTHS = [480, 640, 800, 1200, 1800];

// Path of a photo stored on this site, safely encoded for srcset; null for
// anything else (other websites, SVGs, data: images).
const localPath = (src) => {
  if (typeof src !== 'string') return null;
  const path = src.startsWith(`${SITE}/`) ? src.slice(SITE.length) : src;
  if (!/^\/(?!\/|photo\/)/.test(path) || !/\.(webp|jpe?g|png)$/i.test(path)) return null;
  try {
    return path.split('/').map((part) => encodeURIComponent(decodeURIComponent(part))).join('/');
  } catch {
    return null;
  }
};

// One fixed size, for places that take a single address (e.g. video posters).
export const photoAt = (src, width) => {
  const path = localPath(src);
  return path ? `/photo/${width}${path}` : src;
};

// sizes and srcSet come before src so the browser never starts on the original.
export const photo = (src, sizes = '100vw') => {
  const path = localPath(src);
  if (!path) return { src };
  return { sizes, srcSet: PHOTO_WIDTHS.map((w) => `/photo/${w}${path} ${w}w`).join(', '), src };
};

// For onError: srcset wins over src, so clear it before showing the fallback.
export const showFallback = (event, fallback) => {
  const img = event.currentTarget;
  img.onerror = null;
  img.removeAttribute('srcset');
  if (img.getAttribute('src') !== fallback) img.src = fallback;
};
