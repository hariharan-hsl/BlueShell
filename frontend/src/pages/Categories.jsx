import React from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import Icon from "../components/Icon";
import ProductGrid from "../components/ProductGrid";
import LazyImage from "../components/LazyImage";
import Reveal from "../components/Reveal";
import StoreHero from "../components/StoreHero";
import { useStore } from "../store";
import { CATEGORY_ART } from "../lib";

export default function Categories() {
  const { cats, products, loading } = useStore();
  const [params, setParams] = useSearchParams();
  const selected = params.get("cat") || "All";

  /* A selected category opens the full store treatment on /shop
     (banner hero, offer row, brand rail) — keep old links working. */
  if (selected !== "All") return <Navigate to={`/shop?cat=${encodeURIComponent(selected)}`} replace />;

  const select = value => {
    const next = new URLSearchParams();
    if (value !== "All") next.set("cat", value);
    setParams(next, { replace: true });
  };

  return (
    <main className="page-wrap category-page">
      <div className="breadcrumbs">
        <Link to="/">Home</Link><span>/</span><b>Categories</b>
      </div>

      <StoreHero
        image="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&q=88&fit=crop"
        eyebrow="BROWSE THE SHELL"
        title="Find your kind of thing."
        tagline="From a little refresh to a whole new favourite — every department, hundreds of picks, one checkout."
        chips={[
          { b: loading ? "…" : String(cats.length), t: " categories" },
          { b: loading ? "…" : String(products.length), t: " products" },
          { b: "₹999+", t: " free delivery" },
          { b: "7-day", t: " easy returns" },
        ]}
        primary={{ label: "Shop everything", to: "/shop" }}
        secondary={{ label: "Today's deals", to: "/deals" }}
        badge={{ icon: "zap", title: "Up to 60% off", text: "BlueShell Days is live" }}
      />

      <div className="category-landing-grid">
        {cats.map((c, i) => (
          <Reveal as={Link} to={`/shop?cat=${encodeURIComponent(c)}`} className="category-landing" delay={(i % 4) * 70} key={c}>
            <LazyImage
              src={CATEGORY_ART[c] || Object.values(CATEGORY_ART)[i % Object.values(CATEGORY_ART).length]}
              alt={c}
            />
            <span>
              <small>EXPLORE</small>
              <b>{c}</b>
              <Icon name="arrow" size={18} />
            </span>
          </Reveal>
        ))}
      </div>

      <div className="all-category-products">
        <div className="section-title">
          <div>
            <span className="eyebrow">POPULAR PICKS</span>
            <h2>Popular picks</h2>
          </div>
          <Link className="text-link" to="/shop">Shop everything <Icon name="arrow" size={16} /></Link>
        </div>

        <div className="category-pill-row">
          {["All", ...cats].map(c => (
            <button key={c} className={c === selected ? "active" : ""} onClick={() => select(c)}>
              {c}
            </button>
          ))}
        </div>

        <ProductGrid products={products.slice(0, 8)} loading={loading} />
      </div>
    </main>
  );
}
