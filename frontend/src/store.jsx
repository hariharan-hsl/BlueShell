import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { request, productsFrom } from "./api";
import { LS, read, user, guestId } from "./lib";

/* ── Global store ──
   Everything the shell (header, footer, modals) and the pages share:
   catalogue, banners, cart, wishlist, toasts and quick-view. */
const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [banners, setBanners] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState(() => read(LS.cart, []));
  const [wishlist, setWishlist] = useState(() => read(LS.wish, []));
  const [toast, setToastState] = useState("");
  const [quickView, setQuickView] = useState(null);

  /* Catalogue + CMS content (never blocks the shell on failure) */
  useEffect(() => {
    let alive = true;
    Promise.allSettled([productsFrom(), request("/banners"), request("/categories")]).then(([p, b, c]) => {
      if (!alive) return;
      if (p.status === "fulfilled") setProducts(p.value);
      if (b.status === "fulfilled" && Array.isArray(b.value)) setBanners(b.value);
      if (c.status === "fulfilled" && Array.isArray(c.value)) setCategories(c.value);
      setLoading(false);
    });
    return () => { alive = false; };
  }, []);

  /* Pull server-side cart/wishlist once a session token exists */
  useEffect(() => {
    if (!localStorage.getItem(LS.token)) return;
    Promise.allSettled([
      request(`/cart/${user()?._id || guestId()}`),
      request(`/wishlist?userId=${encodeURIComponent(user()?._id || guestId())}`),
    ]).then(([c, w]) => {
      if (c.status === "fulfilled" && c.value?.items)
        setCart(c.value.items.map(i => ({ id: i.product?._id || i.product, qty: i.quantity })));
      if (w.status === "fulfilled" && Array.isArray(w.value))
        setWishlist(w.value.map(i => String(i._id || i)));
    });
  }, []);

  /* Persist */
  useEffect(() => { localStorage.setItem(LS.cart, JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem(LS.wish, JSON.stringify(wishlist)); }, [wishlist]);

  /* Toast auto-dismiss */
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToastState(""), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const toastFn = useCallback(msg => setToastState(String(msg || "")), []);

  const addCart = useCallback(async (product, qty = 1) => {
    try {
      if (localStorage.getItem(LS.token))
        await request("/cart", {
          method: "POST",
          body: JSON.stringify({ userId: user()?._id || guestId(), productId: product._id, quantity: qty }),
        });
      setCart(items => {
        const found = items.find(i => String(i.id) === String(product._id));
        return found
          ? items.map(i => (String(i.id) === String(product._id) ? { ...i, qty: i.qty + qty } : i))
          : [...items, { id: product._id, qty }];
      });
      toastFn("Added to your cart");
    } catch (err) {
      toastFn(err.message);
    }
  }, [toastFn]);

  const toggleWish = useCallback(async product => {
    try {
      let next = null;
      if (localStorage.getItem(LS.token)) {
        const data = await request("/wishlist/toggle", {
          method: "POST",
          body: JSON.stringify({ userId: user()?._id || guestId(), productId: product._id }),
        });
        if (Array.isArray(data)) next = data.map(x => String(x._id || x));
      }
      let removed = false;
      setWishlist(old => {
        if (next) {
          removed = !next.includes(String(product._id));
          return next;
        }
        removed = old.includes(String(product._id));
        return removed ? old.filter(id => id !== String(product._id)) : [...old, String(product._id)];
      });
      toastFn(removed ? "Removed from wishlist" : "Saved to wishlist");
    } catch (err) {
      toastFn(err.message);
    }
  }, [toastFn]);

  const cats = useMemo(
    () => [...new Set([...categories.map(c => c.name || c), ...products.map(p => p.category)])].filter(Boolean),
    [categories, products]
  );
  const featured = useMemo(
    () => [...products].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 8),
    [products]
  );
  const cartCount = useMemo(() => cart.reduce((n, item) => n + Number(item.qty || 0), 0), [cart]);
  const wished = useCallback(id => wishlist.includes(String(id)), [wishlist]);

  const value = useMemo(
    () => ({
      request, products, setProducts, banners, categories, cats, featured, loading,
      cart, setCart, wishlist, setWishlist, cartCount, wished, addCart, toggleWish,
      toast: toastFn, toastMessage: toast,
      quickView, openQuick: setQuickView, closeQuick: () => setQuickView(null),
      member: user(),
    }),
    [products, banners, categories, cats, featured, loading, cart, wishlist, cartCount,
     wished, addCart, toggleWish, toastFn, toast, quickView]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
};
