import React from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import HeroSlider from "../components/HeroSlider";
import Reveal from "../components/Reveal";
import ProductGrid from "../components/ProductGrid";
import LazyImage from "../components/LazyImage";
import { useStore } from "../store";
import { brandLogoSrc, CATEGORY_ART, EDITORIAL } from "../lib";

const HOME_BRANDS = [
  "Apple", "Samsung", "Google", "OnePlus", "Motorola", "Xiaomi",
  "Sony", "LG", "HP", "Dell", "JBL", "Bose", "Meta", "DJI",
  "Nike", "Adidas", "Puma", "Lenovo", "IKEA", "Garmin", "Fitbit", "Zara",
];

export default function Home() {
  const { cats, featured, loading, toast } = useStore();
  const featuredEight = featured.slice(0, 8);

  return (
    <main className="page-wrap home-wrap">
      <HeroSlider />

      {/* ── Category circles ── */}
      <Reveal as="section" className="category-strip">
        <div className="strip-head">
          <span className="eyebrow">SHOP BY CATEGORY</span>
          <Link className="text-link" to="/categories">All categories <Icon name="arrow" size={15} /></Link>
        </div>
        <div className="circle-rail">
          {cats.slice(0, 12).map((c, i) => (
            <Link className="circle-card" to={`/shop?cat=${encodeURIComponent(c)}`} key={c}>
              <span className="circle-photo">
                <LazyImage src={CATEGORY_ART[c] || Object.values(CATEGORY_ART)[i % Object.values(CATEGORY_ART).length]} alt="" />
              </span>
              <b>{c}</b>
            </Link>
          ))}
        </div>
      </Reveal>

      <section className="brand-block" aria-label="Featured brands">
        <div className="brand-heading">
          <span className="eyebrow">SHOP YOUR FAVOURITES</span>
          <h2 className="brand-title">Brands you know and love</h2>
        </div>
        <div className="brand-marquee">
          <div className="brand-track">
            {[0, 1].map(copy => (
              <div className="brand-track-group" key={copy} aria-hidden={copy === 1}>
                {HOME_BRANDS.map(brand => (
                  <Link
                    className="brand-logo"
                    to={`/shop?q=${encodeURIComponent(brand)}`}
                    key={`${copy}-${brand}`}
                    tabIndex={copy === 1 ? -1 : undefined}
                    aria-label={`Shop ${brand}`}
                  >
                    <img
                      src={brandLogoSrc(brand)}
                      alt=""
                      loading="lazy"
                      onError={e => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.nextSibling?.classList.add("show");
                      }}
                    />
                    <span className="brand-logo-fallback">{brand}</span>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Popular grid ── */}
      <Reveal as="section" className="featured-section">
        <div className="section-title">
          <div>
            <span className="eyebrow">THE GOOD STUFF</span>
            <h2>Popular right now</h2>
          </div>
          <Link className="text-link" to="/shop">View everything <Icon name="arrow" size={16} /></Link>
        </div>
        <ProductGrid products={featuredEight} loading={loading} />
      </Reveal>

      {/* ── Editorial promo ── */}
      <Reveal as="section" className="editorial-promo">
        <div className="promo-copy">
          <span className="eyebrow">GOOD THINGS, BETTER PRICES</span>
          <h2>Everyday favourites.<br />A little less.</h2>
          <p>
            Find something lovely in our latest offers — thoughtfully selected, ready for your
            next everyday. Extra 10% off with code <b>BLUESHELL10</b>.
          </p>
          <Link to="/deals" className="button button-dark">Shop the deals <Icon name="arrow" size={17} /></Link>
          <div className="promo-points">
            <span><Icon name="check" size={14} /> Hand-picked quality</span>
            <span><Icon name="check" size={14} /> Fast dispatch</span>
            <span><Icon name="check" size={14} /> Easy returns</span>
          </div>
        </div>
        <div className="promo-photo">
          <LazyImage src={EDITORIAL.promo} alt="New season collection" />
          <span className="promo-sticker">UP TO<br /><b>60%</b><br />OFF</span>
        </div>
      </Reveal>

      {/* ── Benefits ── */}
      <Reveal as="section" className="benefits">
        <div><Icon name="truck" /><span><b>Delivery, on us</b><small>On orders over ₹999</small></span></div>
        <div><Icon name="shield" /><span><b>Checkout securely</b><small>Your details stay protected</small></span></div>
        <div><Icon name="return" /><span><b>Easy returns</b><small>7 days to decide</small></span></div>
        <div><Icon name="headset" /><span><b>Here to help</b><small>Real support, every day</small></span></div>
      </Reveal>

      {/* ── Newsletter ── */}
      <Reveal as="section" className="newsletter">
        <div className="newsletter-glow" aria-hidden="true" />
        <div>
          <span className="eyebrow">NOTES FROM BLUESHELL</span>
          <h2>A good thing in your inbox.</h2>
          <p>Get first dibs on new finds and members-only offers. No spam, ever.</p>
        </div>
        <form
          onSubmit={e => {
            e.preventDefault();
            e.currentTarget.reset();
            toast("You’re on the list. Keep an eye on your inbox!");
          }}
        >
          <input type="email" placeholder="Your email address" required aria-label="Email address" />
          <button type="submit">Join us <Icon name="arrow" size={16} /></button>
        </form>
      </Reveal>
    </main>
  );
}
