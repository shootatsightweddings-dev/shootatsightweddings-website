import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import useSEO from "../hooks/useSEO";
import Breadcrumbs from "../components/Breadcrumbs";
import { API_URL } from "../config";
import { shootPath } from "../utils/shootPath";
import "./WeddingGallery.css";


const WeddingGallery = () => {
  useSEO({
    title: "Real Wedding Photos, Bangalore & Beyond | Shoot At Sight",
    description: "See complete wedding galleries: Raghu Dixit & Varijashree, an Udupi beach wedding, Hyderabad, Sydney and more. Candid and editorial, from ₹1.7 lakh.",
  });

  const [verticalShoots, setVerticalShoots] = useState([]);
  const [horizontalShoots, setHorizontalShoots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShoots = async () => {
      try {
        const res = await fetch(`${API_URL}/shoots`);
        const data = await res.json();
        const weddingShoots = (data.data || []).filter(
          (s) => s.category?.toLowerCase() === "wedding"
        );

        const verts = [];
        const horizs = [];

        await Promise.all(
          weddingShoots.map((shoot) => {
            return new Promise((resolve) => {
              const img = new Image();
              img.onload = () => {
                if (img.naturalHeight > img.naturalWidth) {
                  verts.push(shoot);
                } else {
                  horizs.push(shoot);
                }
                resolve();
              };
              img.onerror = () => {
                if (
                  shoot.title?.toLowerCase().includes("priyanka") ||
                  shoot.title?.toLowerCase().includes("shipra") ||
                  shoot.title?.toLowerCase().includes("raghu")
                ) {
                  verts.push(shoot);
                } else {
                  horizs.push(shoot);
                }
                resolve();
              };
              img.src = shoot.heroImage;
            });
          })
        );

        // The studio's chosen order (displayOrder) within each row type;
        // couples without one follow, by name. Layout is unchanged.
        const byOrder = (a, b) => (a.displayOrder ?? 1000) - (b.displayOrder ?? 1000) || String(a.title).localeCompare(String(b.title));
        verts.sort(byOrder);
        horizs.sort(byOrder);

        setVerticalShoots(verts);
        setHorizontalShoots(horizs);
      } catch (err) {
        console.error("Failed to fetch shoots", err);
      } finally {
        setLoading(false);
      }
    };
    fetchShoots();
  }, []);

  return (
    <div className="wg-page">
      <Breadcrumbs />

      {/* Header */}
      <div className="wg-header">
        <Link to="/portfolio" className="wg-back">&#8592; BACK TO GALLERIES</Link>
        <h1 className="wg-title">
          celebrating{" "}
          <span className="wg-title-normal">Unforgettable</span>{" "}
          <span className="wg-title-script">Moments</span>
        </h1>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="wg-loading">
          <span className="wg-spinner" />
        </div>
      )}

      {/* Paired Orientation Sections */}
      {!loading && (
        <div className="wg-sections-container">

          {/* Wide-cover couples first, in the studio's chosen order (2 per row) */}
          {/* Horizontal Couples Pair Row (2-col landscape grid) */}
          {horizontalShoots.length > 0 && (
            <div className="wg-pair-section">
              <div className="wg-pair-grid wg-pair-grid--horizontal">
                {horizontalShoots.map((shoot) => (
                  <Link
                    key={shoot.slug}
                    to={shootPath(shoot)}
                    className="wg-cell wg-cell--horizontal"
                  >
                    <img
                      src={shoot.heroImage}
                      alt={shoot.title}
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/aishwarya%20and%20akshay/KRP_8213.webp";
                      }}
                    />
                    <div className="wg-cell-overlay">
                      <span className="wg-couple-name">{shoot.title}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Vertical Couples Pair Row (3-col portrait grid) */}
          {verticalShoots.length > 0 && (
            <div className="wg-pair-section">
              <div className="wg-pair-grid wg-pair-grid--vertical">
                {verticalShoots.map((shoot) => (
                  <Link
                    key={shoot.slug}
                    to={shootPath(shoot)}
                    className="wg-cell wg-cell--vertical"
                  >
                    <img
                      src={shoot.heroImage}
                      alt={shoot.title}
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/aishwarya%20and%20akshay/KRP_8213.webp";
                      }}
                    />
                    <div className="wg-cell-overlay">
                      <span className="wg-couple-name">{shoot.title}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
};

export default WeddingGallery;
