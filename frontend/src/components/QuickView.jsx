import React, { useEffect } from "react";
import Icon from "./Icon";
import LazyImage from "./LazyImage";
import { useStore } from "../store";
import { CATEGORY_ART, money } from "../lib";

/* Quick-view modal for a single product. */
export default function QuickView() {
  const { quickView: p, closeQuick, addCart, toggleWish, wished } = useStore();

  useEffect(() => {
    if (!p) return;
    const onKey = e => e.key === "Escape" && closeQuick();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [p, closeQuick]);

  if (!p) return null;
  const loved = wished(p._id);

  return (
    <div className="modal-backdrop" onClick={closeQuick}>
      <section
        className="quick-modal"
        role="dialog"
        aria-modal="true"
        aria-label={p.name}
        onClick={e => e.stopPropagation()}
      >
        <button className="modal-close" onClick={closeQuick} aria-label="Close quick view">
          <Icon name="close" />
        </button>
        <div className="quick-layout">
          <div className="quick-media">
            <LazyImage
              className="quick-image"
              src={p.image}
              alt={p.name}
              fallback={CATEGORY_ART[p.category] || CATEGORY_ART.Fashion}
            />
            {p.discount > 0 && <span className="discount-tag">{p.discount}% off</span>}
          </div>
          <div className="quick-copy">
            <span className="eyebrow">{p.brand || p.category}</span>
            <h2>{p.name}</h2>
            <div className="product-meta">
              <span className="rating-chip">
                {Number(p.rating || 0).toFixed(1)} <Icon name="star" size={11} />
              </span>
              <small className="rating-count">{Number(p.reviews || 0)} reviews</small>
            </div>
            <div className="product-price quick-price">
              <b>{money(p.price)}</b>
              {p.oldPrice > p.price && <del>{money(p.oldPrice)}</del>}
            </div>
            <p className="quick-desc">
              {p.description ||
                "A thoughtful everyday pick, made to bring a little more ease to your day."}
            </p>
            <div className="quick-stock">
              <span className="stock-dot" /> In stock · Ready to ship
            </div>
            <div className="quick-actions">
              <button className="button button-blue" onClick={() => { addCart(p); closeQuick(); }}>
                Add to cart <Icon name="bag" size={17} />
              </button>
              <button className={`quick-save ${loved ? "is-loved" : ""}`} onClick={() => toggleWish(p)}>
                <Icon name={loved ? "heart" : "heartOutline"} size={17} />
                {loved ? "Saved to wishlist" : "Add to wishlist"}
              </button>
            </div>
            <ul className="quick-perks">
              <li><Icon name="truck" size={15} /> Free delivery over ₹999</li>
              <li><Icon name="return" size={15} /> 7-day easy returns</li>
              <li><Icon name="shield" size={15} /> 100% secure payments</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
