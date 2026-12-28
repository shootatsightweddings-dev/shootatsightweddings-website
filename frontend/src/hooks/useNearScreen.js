import { useEffect, useRef, useState } from 'react';

// [ref, near]: `near` turns true, once, when the element is within 300px of
// the visible area. Always false in the build's snapshot browser, so large
// media addresses never end up in the static page.
const useNearScreen = () => {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (window.__PRERENDER__ || !ref.current) return undefined;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: '300px 0px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, near];
};

export default useNearScreen;
