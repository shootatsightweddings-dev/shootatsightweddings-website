import { useEffect, useState } from 'react';

// True once the page itself has finished loading. Used to hold back large
// videos so they don't compete with the text, styles and photos.
// Always false in the build's snapshot browser (scripts/prerender.mjs).
const useAfterLoad = () => {
  const [ready, setReady] = useState(() => !window.__PRERENDER__ && document.readyState === 'complete');

  useEffect(() => {
    if (ready || window.__PRERENDER__) return undefined;
    const onLoad = () => setReady(true);
    window.addEventListener('load', onLoad, { once: true });
    return () => window.removeEventListener('load', onLoad);
  }, [ready]);

  return ready;
};

export default useAfterLoad;
