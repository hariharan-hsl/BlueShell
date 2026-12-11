import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import Icon from "./Icon";
import Logo from "./Logo";
import LazyImage from "./LazyImage";
import { useStore } from "../store";
import { ANNOUNCEMENTS, NAV_CATEGORIES, money, user } from "../lib";

/* Site chrome: ticker bar → main bar (logo / search / actions) → category rail. */
export default function Header() {
  const { products, cartCount, wishlist } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const member = user();

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [tick, setTick] = useState(0);
  const boxRef = useRef(null);

  /* Keep the search box in sync with ?q= when landing on /shop */
  useEffect(() => {
    setQuery(new URLSearchParams(location.search).get("q") || "");
    setMenu(false);
    setOpen(false);
  }, [location.pathname, location.search]);

  /* Staggered shadow once the page scrolls */
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Rotating announcement ticker */
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setTick(v => (v + 1) % ANNOUNCEMENTS.length), 4200);
    return () => clearInterval(t);
  }, []);

  /* Close suggestions on outside click */
  useEffect(() => {
    const onDoc = e => { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(p => `${p.name} ${p.category} ${p.brand || ""}`.toLowerCase().includes(q))
      .slice(0, 5);
  }, [query, products]);

  const submit = e => {
    e.preventDefault();
    setOpen(false);
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <>
      {/* ── Announcement ticker ── */}
      <div className="ticker-bar">
        <div className="ticker-inner">
          <span className="ticker-dot" />
          <span className="ticker-text" key={tick}>
            {ANNOUNCEMENTS[tick]}
          </span>
        </div>
        <div className="ticker-links">
          <Link to="/account#tracking"><Icon name="package" size={13} /> Track order</Link>
          <Link to="/contact"><Icon name="headset" size={13} /> Help</Link>
          <Link to="/about">About us</Link>
        </div>
      </div>

      {/* ── Main bar ── */}
      <header className={`site-header ${stuck ? "is-stuck" : ""}`}>
        <div className="header-main">
          <button className="icon-btn hamburger" aria-label="Open menu" onClick={() => setMenu(true)}>
            <Icon name="menu" />
          </button>

          <Link to="/" className="brand" aria-label="BlueShell home">
            <Logo size={36} />
          </Link>

          <form className="search-box" onSubmit={submit} ref={boxRef} role="search">
            <Icon name="search" size={18} className="search-icon" />
            <input
              value={query}
              onChange={e => { setQuery(e.target.value); setOpen(true); }}
              onFocus={() => setOpen(true)}
              placeholder="Search for products, brands and more"
              aria-label="Search products"
              aria-expanded={open && !!query}
            />
            {query && (
              <button type="button" className="search-clear" onClick={() => setQuery("")} aria-label="Clear search">
                <Icon name="close" size={15} />
              </button>
            )}
            <button type="submit" className="search-go" aria-label="Search">
              <Icon name="search" size={17} />
            </button>

            {open && query.trim() && (
              <div className="suggestions">
                {matches.length ? (
                  matches.map(p => (
                    <Link to={`/shop?q=${encodeURIComponent(p.name)}`} key={p._id} onClick={() => setOpen(false)}>
                      <LazyImage src={p.image} alt="" fallback={undefined} />
                      <span>
                        <b>{p.name}</b>
                        <small>{p.category} · {money(p.price)}</small>
                      </span>
                      <Icon name="chevron" size={15} />
                    </Link>
                  ))
                ) : (
                  <p>No matching products yet — try another keyword.</p>
                )}
                <button className="suggestion-all" type="button" onClick={submit}>
                  See all results for “{query}” <Icon name="arrow" size={15} />
                </button>
              </div>
            )}
          </form>

          <div className="header-actions">
            <Link to="/account" className="signin-btn">
              <Icon name="user" size={17} />
              <span className="signin-copy">
                <b>{member ? `Hi, ${member.name?.split(" ")[0]}` : "Sign in"}</b>
                <small>Account & orders <Icon name="chevron-down" size={11} /></small>
              </span>
            </Link>
            <Link to="/account#wishlist" className="header-icon" aria-label={`Wishlist, ${wishlist.length} items`}>
              <Icon name="heartOutline" size={21} />
              <span className="icon-label">Wishlist</span>
              {wishlist.length > 0 && <i>{wishlist.length}</i>}
            </Link>
            <Link to="/account#cart" className="header-icon" aria-label={`Cart, ${cartCount} items`}>
              <Icon name="bag" size={21} />
              <span className="icon-label">Cart</span>
              {cartCount > 0 && <i>{cartCount}</i>}
            </Link>
          </div>
        </div>

        {/* ── Category rail ── */}
        <nav className="category-nav" aria-label="Shop categories">
          <NavLink to="/shop" className={({ isActive }) => (isActive && location.search === "" ? "active" : "")}>
            <Icon name="spark" size={13} /> For you
          </NavLink>
          {NAV_CATEGORIES.map(c => (
            <NavLink
              key={c}
              to={`/shop?cat=${encodeURIComponent(c)}`}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {c}
            </NavLink>
          ))}
          <NavLink to="/deals" className="nav-deal">
            <Icon name="zap" size={13} /> Hot deals
          </NavLink>
          <NavLink to="/new-arrivals">New arrivals</NavLink>
          <NavLink to="/best-sellers">Best sellers</NavLink>
        </nav>
      </header>

      {/* ── Mobile drawer ── */}
      {menu && (
        <div className="mobile-overlay" onClick={() => setMenu(false)}>
          <nav onClick={e => e.stopPropagation()} aria-label="Mobile menu">
            <div className="drawer-head">
              <Logo size={30} />
              <button className="close-menu" onClick={() => setMenu(false)} aria-label="Close menu">
                <Icon name="close" /> Close
              </button>
            </div>
            <Link to="/shop">Shop all <Icon name="chevron" size={16} /></Link>
            <Link to="/categories">Categories <Icon name="chevron" size={16} /></Link>
            <Link to="/new-arrivals">New arrivals <Icon name="chevron" size={16} /></Link>
            <Link to="/best-sellers">Best sellers <Icon name="chevron" size={16} /></Link>
            <Link to="/deals" className="drawer-deal">Hot deals <Icon name="zap" size={15} /></Link>
            <Link to="/about">About BlueShell <Icon name="chevron" size={16} /></Link>
            <Link to="/contact">Contact us <Icon name="chevron" size={16} /></Link>
            <Link to="/account">My account <Icon name="chevron" size={16} /></Link>
            <div className="drawer-foot">
              <span><Icon name="truck" size={14} /> Free delivery over ₹999</span>
              <span><Icon name="return" size={14} /> 7-day returns</span>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
