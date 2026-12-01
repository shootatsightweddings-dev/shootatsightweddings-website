// Films in /film-videos/ have a lighter 720p copy (<name>-720.mp4) for
// phones: about half the size, so they start faster on mobile data. Phones
// get that copy first; if it is missing (e.g. a film just added in admin),
// the browser falls back to the full file listed next.
const PHONE_QUERY = '(max-width: 768px)';

function phoneVersion(url) {
  return /\/film-videos\/[^/]+\.mp4$/.test(url || '') && !/-720\.mp4$/.test(url)
    ? url.replace(/\.mp4$/, '-720.mp4')
    : null;
}

export default function FilmSources({ src }) {
  const phone = phoneVersion(src);
  return (
    <>
      {phone && <source src={phone} media={PHONE_QUERY} type="video/mp4" />}
      <source src={src} type="video/mp4" />
    </>
  );
}
