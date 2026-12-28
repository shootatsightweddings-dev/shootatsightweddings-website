import { useEffect } from 'react';
import useAfterLoad from '../hooks/useAfterLoad';
import useNearScreen from '../hooks/useNearScreen';

// A silent looping background video that downloads only when the visitor
// scrolls near it; the still image shows until it plays.
const LazyVideo = ({ src, poster, className }) => {
  const [ref, near] = useNearScreen();
  const pageLoaded = useAfterLoad();
  const active = pageLoaded && near;

  useEffect(() => {
    const video = ref.current;
    if (!active || !video) return;
    // iPhone Safari autoplays only when the muted attribute is present.
    video.muted = true;
    video.setAttribute('muted', '');
    video.play()?.catch(() => {});
  }, [active, ref]);

  return (
    <video ref={ref} src={active ? src : undefined} poster={near ? poster : undefined} preload="none" autoPlay loop muted playsInline className={className} />
  );
};

export default LazyVideo;
