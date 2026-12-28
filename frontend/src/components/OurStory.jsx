import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { useSiteConfig } from '../context/siteConfigState';
import { photo } from '../utils/photo';
import './OurStory.css';

gsap.registerPlugin(ScrollTrigger);

const OurStory = () => {
  const containerRef = useRef(null);
  const { config } = useSiteConfig();

  const storyContent = config?.about_philosophy || {
    tagline: '01 // OUR PHILOSOPHY',
    titleMain: 'The Art',
    titleHighlight: 'Observing',
    pLead: 'We approach each wedding not as a checklist, but as a living, breathing narrative. Our lenses are drawn to the quiet glances, the unscripted laughter, and the fleeting tears.',
    pBody: "We believe the most profound moments aren't the ones directed, but the ones discovered. Our approach is quiet, immersive, and deeply intentional.",
    stat1Num: '250+',
    stat1Label: 'Weddings Covered',
    stat2Num: '15+',
    stat2Label: 'Cities Covered',
    img1: '/shoot-sight-latest-images/SYD08443%20(3).jpg.webp',
    img2: '/shoot-sight-latest-images/DSC_0347-_2_.jpg.webp',
    img3: '/shoot-sight-latest-images/NGD_5981-_1_.jpg.webp'
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax for images
      gsap.to(".story-img-wrapper.type-1 img", {
        scale: 1.1,
        y: -30,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      });

      gsap.to(".story-img-wrapper.type-2", {
        y: -100,
        x: -20,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      });

      gsap.to(".story-img-wrapper.type-3", {
        y: -60,
        x: -20,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.4
        }
      });

      // Text reveal
      gsap.from(".story-content-new > *", {
        y: 30,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%"
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="boutique-story-section">
      <div className="container">
        <div className="story-grid-new">

          {/* VISUALS NOW ON THE LEFT */}
          <div className="story-visuals-new">
            <div className="story-img-wrapper type-1">
              <img loading="lazy" decoding="async" {...photo(storyContent.img1, '(max-width: 992px) 100vw, 60vw')} alt={storyContent.img1Alt || "Wedding portrait"} />
            </div>
            <div className="story-img-wrapper type-2">
              <img loading="lazy" decoding="async" {...photo(storyContent.img2, '450px')} alt={storyContent.img2Alt || "Wedding celebration details"} />
            </div>
            <div className="story-img-wrapper type-3">
              <img loading="lazy" decoding="async" {...photo(storyContent.img3, '450px')} alt={storyContent.img3Alt || "Candid wedding moment"} />
            </div>
          </div>

          {/* CONTENT NOW ON THE RIGHT */}
          <div className="story-content-new">
            <div className="vertical-label">{storyContent.tagline}</div>
            <h1 className="section-title-large" style={{ marginBottom: '40px' }}>
              <span className="story-h1-kicker">Wedding Photographer in Bangalore</span>
              {storyContent.titleMain} <br />of <i>{storyContent.titleHighlight}</i>
            </h1>
            <p className="story-p-lead">
              {storyContent.pLead}
            </p>
            <p className="story-p-new">
              {storyContent.pBody}
            </p>
            <p className="story-p-new">
              Based in Bengaluru, we are <Link to="/wedding-photography-bangalore">candid wedding photographers in Bangalore</Link> who
              also travel across India and abroad. See our <Link to="/wedding-photography-packages-bangalore">wedding photography packages</Link>.
            </p>

            <div className="story-stats-row">
              <div className="stat-item">
                <span className="stat-num">{storyContent.stat1Num}</span>
                <span className="stat-label">{storyContent.stat1Label}</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">{storyContent.stat2Num}</span>
                <span className="stat-label">{storyContent.stat2Label}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OurStory;
