import React from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";

/* Banner hero used at the top of a category store (/shop?cat=…)
   and on the all-categories landing. Photo + dark scrim on the left so the
   copy stays readable over any artwork, stat chips underneath, and a small
   floating offer card on the right. */
export default function StoreHero({ image, eyebrow, title, tagline, chips = [], primary, secondary, badge }) {
  const renderAction = (action, cls) => {
    if (!action) return null;
    const label = (
      <>
        {action.label} <Icon name={action.icon || "arrow"} size={16} />
      </>
    );
    if (String(action.to || "").startsWith("#")) {
      /* In-page jump: scroll directly instead of a hash change, which the
         route-level ScrollToTop would immediately reset to the top. */
      return (
        <a
          className={`button ${cls}`}
          href={action.to}
          onClick={e => {
            e.preventDefault();
            document.querySelector(action.to)?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        >
          {label}
        </a>
      );
    }
    return <Link className={`button ${cls}`} to={action.to}>{label}</Link>;
  };

  return (
    <header className="store-hero">
      <img className="store-hero-bg" src={image} alt="" decoding="async" />
      <span className="store-hero-scrim" aria-hidden="true" />
      <div className="store-hero-body">
        <span className="store-hero-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{tagline}</p>
        {chips.length > 0 && (
          <div className="store-hero-chips">
            {chips.map((c, i) => (
              <span key={i}>
                {c.b && <b>{c.b}</b>}
                {c.t}
              </span>
            ))}
          </div>
        )}
        <div className="store-hero-cta">
          {renderAction(primary, "button-blue")}
          {renderAction(secondary, "button-pale")}
        </div>
      </div>
      {badge && (
        <div className="store-hero-badge">
          <span className="store-hero-badge-ico"><Icon name={badge.icon || "percent"} size={18} /></span>
          <span>
            <b>{badge.title}</b>
            <small>{badge.text}</small>
          </span>
        </div>
      )}
    </header>
  );
}
