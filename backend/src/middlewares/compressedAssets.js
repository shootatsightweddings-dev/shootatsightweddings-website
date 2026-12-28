// Serves the compressed copies of the site's JS and CSS that the build makes
// (frontend/scripts/compress-assets.mjs). nginx only compresses HTML here, so
// without this phones download about 700 KB of code instead of about 160 KB.
// Browsers that don't accept compression get the normal file.

const fs = require('fs');
const path = require('path');

const ASSET = /^\/assets\/[\w.-]+\.(js|css)$/;
const TYPES = { js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8' };

module.exports = (distDir) => (req, res, next) => {
  const match = req.path.match(ASSET);
  if (!match || !['GET', 'HEAD'].includes(req.method)) return next();
  res.vary('Accept-Encoding');
  for (const [encoding, ext] of [['br', '.br'], ['gzip', '.gz']]) {
    const file = path.join(distDir, req.path + ext);
    if (req.acceptsEncodings(encoding) && fs.existsSync(file)) {
      return res.sendFile(file, {
        acceptRanges: false,
        cacheControl: false,
        headers: {
          'Content-Encoding': encoding,
          'Content-Type': TYPES[match[1]],
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      }, (err) => { if (err && !res.headersSent) next(err); });
    }
  }
  return next();
};
