import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import useSEO from "../hooks/useSEO";
import Breadcrumbs from "../components/Breadcrumbs";
import { useSiteConfig } from "../context/siteConfigState";
import { defaultPortfolio } from "../data/portfolioDefaults";
import { photo } from "../utils/photo";
import { photoAlt } from "../data/photoAlts";
import "./Portfolio.css";

/* ══════════════════════════
   LIGHTBOX COMPONENT
══════════════════════════ */
const Lightbox = ({ images, startIndex, onClose }) => {
  const [current, setCurrent] = useState(startIndex);
  const [sliding, setSliding] = useState(false);
  const [dir, setDir] = useState(0);

  const go = useCallback((direction) => {
    if (sliding) return;
    setDir(direction);
    setSliding(true);
    setTimeout(() => {
      setCurrent((c) => (c + direction + images.length) % images.length);
      setSliding(false);
      setDir(0);
    }, 250);
  }, [sliding, images.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft")  go(-1);
      if (e.key === "Escape")     onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const slideClass = sliding ? (dir > 0 ? "lb-exit-left" : "lb-exit-right") : "lb-enter";

  return (
    <div className="lb-overlay" onClick={onClose}>
      {/* Close button */}
      <button className="lb-close" onClick={onClose} aria-label="Close">&#10005;</button>

      {/* Image */}
      <div className={`lb-img-wrap ${slideClass}`} onClick={(e) => e.stopPropagation()}>
        <img src={images[current]} alt={photoAlt(images[current], `Image ${current + 1}`)} />
      </div>

      {/* Prev */}
      <button className="lb-arrow lb-arrow--prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous">
        &#8249;
      </button>

      {/* Next */}
      <button className="lb-arrow lb-arrow--next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next">
        &#8250;
      </button>

      {/* Counter */}
      <span className="lb-counter">{current + 1} / {images.length}</span>
    </div>
  );
};

/* ══════════════════════════
   PORTFOLIO PAGE
══════════════════════════ */
const Portfolio = () => {
  const { config } = useSiteConfig();
  const portfolioContent = config?.portfolio_page || defaultPortfolio;
  const portfolioHeroImages = portfolioContent.heroImages?.length >= 5 ? portfolioContent.heroImages : defaultPortfolio.heroImages;
  const featuredImages = portfolioContent.featuredImages?.length ? portfolioContent.featuredImages : defaultPortfolio.featuredImages;
  const portfolioHeading = portfolioContent.heading || defaultPortfolio.heading;
  const collections = portfolioContent.collections?.length === defaultPortfolio.collections.length
    ? portfolioContent.collections
    : defaultPortfolio.collections;
  const featuredTitle = portfolioContent.featuredTitle || defaultPortfolio.featuredTitle;

  useSEO({
    title: 'Wedding Portfolio: Real Bangalore Weddings | Shoot At Sight',
    description: "Full galleries from real weddings in Bangalore, Udupi, Hyderabad and Sydney, plus pre-wedding shoots in Paris and Dubai. Rated 5.0 by 83 couples.",
    ogImage: portfolioHeroImages[0],
  });

  const [lightbox, setLightbox] = useState(null);
  const openLb = (images, index) => setLightbox({ images, index });
  const closeLb = useCallback(() => setLightbox(null), []);

  const [activeIdx, setActiveIdx] = useState(2);

  const prevHero = () => {
    setActiveIdx((prev) => (prev - 1 + portfolioHeroImages.length) % portfolioHeroImages.length);
  };

  const nextHero = () => {
    setActiveIdx((prev) => (prev + 1) % portfolioHeroImages.length);
  };

  // Helper to compute 5 visible items centered around activeIdx
  const getVisibleItems = () => {
    const total = portfolioHeroImages.length;
    return [-2, -1, 0, 1, 2].map((offset) => {
      const index = (activeIdx + offset + total) % total;
      return {
        img: portfolioHeroImages[index],
        offset,
        index,
      };
    });
  };

  return (
    <div className="ptf-page">

      {/* ── 1. LUXURY 5-PANEL HERO CAROUSEL BANNER ── */}
      <div className="ptf-hero-banner">

        <div className="ptf-hero-heading-wrap">
          <h1 className="ptf-hero-heading">{portfolioHeading}</h1>
        </div>

        {/* 5 Vertical Panel Stage */}
        <div className="ptf-hero-stage">
          {getVisibleItems().map(({ img, offset, index }) => (
            <div
              key={`${index}-${offset}`}
              className={`ptf-hero-card ptf-hero-card--${
                offset === 0
                  ? "center"
                  : offset < 0
                  ? `left-${Math.abs(offset)}`
                  : `right-${offset}`
              }`}
              onClick={() => openLb(portfolioHeroImages, index)}
            >
              <img loading="eager" {...photo(img, "(max-width: 768px) 450px, 700px")} alt={photoAlt(img, `Portfolio frame ${index + 1}`)} />
            </div>
          ))}
        </div>

        {/* Nav Controls */}
        <button className="ptf-hero-nav ptf-hero-nav--prev" onClick={prevHero} aria-label="Previous image">
          &larr;
        </button>
        <button className="ptf-hero-nav ptf-hero-nav--next" onClick={nextHero} aria-label="Next image">
          &rarr;
        </button>
      </div>

      <Breadcrumbs />

      {/* ── 2. COLLECTION SECTIONS ── */}
      {collections.map((col) => (
        <section key={col.id} className="ptf-collection">
          <div className="ptf-col-header">
            <h2 className="ptf-col-heading">
              <span className="ptf-col-serif">{col.title}</span>
              <span className="ptf-col-script">collection</span>
            </h2>
            <div className="ptf-col-line" />
            <span className="ptf-col-tagline">{col.tagline}</span>
          </div>

          <div className="ptf-col-panels">
            {col.panels.map((panel) => (
              <Link key={panel.label} to={panel.to} className="ptf-col-panel">
                <img loading="lazy" {...photo(panel.img, "(max-width: 768px) 100vw, 700px")} alt={panel.label} className="ptf-col-panel-img" style={panel.position || panel.positionMobile ? { "--pos": panel.position, "--pos-m": panel.positionMobile } : undefined} />
                <div className={`ptf-col-panel-text${panel.labelAt ? ` ptf-col-panel-text--${panel.labelAt}` : ""}`}><span>{panel.label}</span></div>
              </Link>
            ))}
          </div>
        </section>
      ))}

      {/* ── 3. FEATURED WEDDING ── */}
      <section className="ptf-featured">
        <div className="ptf-featured-label">
          <span className="ptf-featured-script">Featured</span>
          <span className="ptf-featured-serif">{featuredTitle.replace(/^featured\s*/i, '')}</span>
          <Link to="/portfolio/wedding" className="ptf-featured-more">VIEW MORE +</Link>
        </div>
        <div className="ptf-featured-grid">
          {featuredImages.map((img, i) => (
            <div key={i} className="ptf-featured-cell" onClick={() => openLb(featuredImages, i)}>
              <img loading="lazy" {...photo(img, "(max-width: 768px) 60vw, 500px")} alt={photoAlt(img, `Featured ${i + 1}`)} />
            </div>
          ))}
        </div>
      </section>

      {/* ══ LIGHTBOX ══ */}
      {lightbox && (
        <Lightbox images={lightbox.images} startIndex={lightbox.index} onClose={closeLb} />
      )}

    </div>
  );
};


export default Portfolio;
