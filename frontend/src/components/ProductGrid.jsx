import React from "react";
import ProductCard from "./ProductCard";
import Icon from "./Icon";

/* Responsive product grid with shimmer skeletons + empty state. */
export default function ProductGrid({ products, loading, className = "" }) {
  if (loading) {
    return (
      <div className={`product-grid ${className}`} aria-busy="true" aria-label="Loading products">
        {Array.from({ length: 8 }, (_, i) => (
          <div className="skeleton-card" key={i}>
            <div className="skeleton-media" />
            <span />
            <span />
            <span className="skeleton-price" />
          </div>
        ))}
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="empty-result">
        <span className="empty-icon"><Icon name="search" size={26} /></span>
        <b>No products found</b>
        <p>Try a different search, category or price range.</p>
      </div>
    );
  }

  return (
    <div className={`product-grid ${className}`}>
      {products.map(p => (
        <ProductCard key={p._id} p={p} />
      ))}
    </div>
  );
}
