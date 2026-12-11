import React, { useRef } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";

/* Horizontal, snap-scrolling rail with overlay edge arrows.
   The header is optional — sections can render their own. */
export default function Rail({ eyebrow, title, to, linkLabel = "View all", children, className = "" }) {
  const track = useRef(null);
  const scroll = dir => {
    const node = track.current;
    if (!node) return;
    node.scrollBy({ left: dir * Math.round(node.clientWidth * 0.82), behavior: "smooth" });
  };

  return (
    <section className={`rail-section ${className}`}>
      {title && (
        <div className="section-title">
          <div>
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h2>{title}</h2>
          </div>
          <div className="rail-tools">
            {to && (
              <Link className="text-link" to={to}>
                {linkLabel} <Icon name="arrow" size={16} />
              </Link>
            )}
          </div>
        </div>
      )}

      <div className="rail-wrap">
        <button className="rail-arrow rail-arrow--left" onClick={() => scroll(-1)} aria-label="Scroll left">
          <Icon name="chevron-left" size={17} />
        </button>
        <div className="rail" ref={track}>
          {children}
        </div>
        <button className="rail-arrow rail-arrow--right" onClick={() => scroll(1)} aria-label="Scroll right">
          <Icon name="chevron" size={17} />
        </button>
      </div>

      {to && !title && (
        <div className="rail-foot">
          <Link className="text-link" to={to}>{linkLabel} <Icon name="arrow" size={15} /></Link>
        </div>
      )}
    </section>
  );
}
