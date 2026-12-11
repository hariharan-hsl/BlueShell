import React, { memo, useState } from "react";
import Icon from "./Icon";
import LazyImage from "./LazyImage";
import { useStore } from "../store";
import { CATEGORY_ART, money } from "../lib";

/* Product card — memoised because grids re-render on every filter change. */
function ProductCard({ p, compact = false }) {
  const { addCart, toggleWish, wished, openQuick } = useStore();
  const [added, setAdded] = useState(false);
  const loved = wished(p._id);
  const savePct = p.oldPrice > p.price ? Math.round(((p.oldPrice - p.price) * 100) / p.oldPrice) : 0;

  const onAdd = () => {
    addCart(p);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className={`product-card ${compact ? "product-card--compact" : ""}`}>
      <div className="product-image" onClick={() => openQuick(p)}>
        <LazyImage
          src={p.image}
          alt={p.name || "BlueShell product"}
          fallback={CATEGORY_ART[p.category] || CATEGORY_ART.Fashion}
        />
        {p.discount > 0 && <span className="discount-tag">{p.discount}% off</span>}
        {p.badge && <span className="badge-tag">{p.badge}</span>}
        <button
          className={`wish-button ${loved ? "is-loved" : ""}`}
          onClick={e => { e.stopPropagation(); toggleWish(p); }}
          aria-label={loved ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Icon name={loved ? "heart" : "heartOutline"} size={17} />
        </button>
        <button
          className="quick-link"
          onClick={e => { e.stopPropagation(); openQuick(p); }}
        >
          <Icon name="eye" size={14} /> Quick view
        </button>
      </div>

      <div className="product-copy">
        <small>{p.brand || p.category}</small>
        <a
          href="#"
          className="product-name"
          onClick={e => { e.preventDefault(); openQuick(p); }}
        >
          {p.name}
        </a>
        <div className="product-meta">
          <span className="rating-chip">
            {Number(p.rating || 0).toFixed(1)} <Icon name="star" size={11} />
          </span>
          <small className="rating-count">({Number(p.reviews || 0).toLocaleString("en-IN")})</small>
        </div>
        <div className="product-price">
          <b>{money(p.price)}</b>
          {p.oldPrice > p.price && <del>{money(p.oldPrice)}</del>}
          {savePct > 0 && <small className="save-chip">Save {savePct}%</small>}
        </div>
        <button className={`add-button ${added ? "is-added" : ""}`} onClick={onAdd}>
          {added ? <><Icon name="check" size={15} /> Added</> : <>Add to cart <Icon name="bag" size={15} /></>}
        </button>
      </div>
    </article>
  );
}

export default memo(ProductCard);
