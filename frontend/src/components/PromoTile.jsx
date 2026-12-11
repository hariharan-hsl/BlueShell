import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";

/* Small promo banner tile.
   Prefers the drop-in artwork from public/banners/ (its copy is baked in);
   if that file is missing it swaps to stock photography and draws its own
   copy on top, so the strip always looks finished. tile.copy forces the
   drawn copy even when the image itself is stock art. */
export default function PromoTile({ tile }) {
  const [localFailed, setLocalFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const src = localFailed ? tile.fallback : tile.image;
  const showCopy = localFailed || tile.copy;

  /* A new source starts hidden again so the swap never flashes. */
  useEffect(() => { setReady(false); }, [src]);

  return (
    <Link
      className={`promo-tile ${tile.wide ? "promo-tile--wide" : ""} ${showCopy ? "has-copy" : ""}`}
      to={tile.to}
    >
      <img
        className={`promo-tile-img ${ready ? "is-ready" : ""}`}
        src={src}
        alt={tile.title}
        loading="lazy"
        decoding="async"
        onLoad={() => setReady(true)}
        onError={() => { if (!localFailed) setLocalFailed(true); }}
      />
      {showCopy && (
        <span className="promo-tile-copy">
          <small className="eyebrow">{tile.eyebrow}</small>
          <b>{tile.title}</b>
          <em>{tile.text}</em>
          <span className="promo-tile-cta">{tile.cta} <Icon name="arrow" size={14} /></span>
        </span>
      )}
      <span className="promo-tile-go" aria-hidden="true"><Icon name="arrow" size={15} /></span>
    </Link>
  );
}
