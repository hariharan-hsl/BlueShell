import React, { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Outlet, useLocation, Link } from "react-router-dom";
import { StoreProvider, useStore } from "./store";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import QuickView from "./components/QuickView";
import Logo from "./components/Logo";
import Icon from "./components/Icon";
import Home from "./pages/Home";

/* ── Route-level code splitting ──
   Home stays eager (it's the landing page); everything else loads on demand. */
const Shop = lazy(() => import("./pages/Shop"));
const Categories = lazy(() => import("./pages/Categories"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Account = lazy(() => import("./pages/Account"));
const Admin = lazy(() => import("./pages/Admin"));
const NotFound = lazy(() => import("./pages/NotFound"));

/* Scroll to top on navigation (keeps the hash-tab account behaviour) */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}

/* Suspense fallback — branded page loader */
export function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-label="Loading page">
      <span className="page-loader-mark"><Logo size={54} variant="mark" /></span>
      <span className="page-loader-bar"><i /></span>
    </div>
  );
}

/* Storefront chrome — header + animated route outlet + footer */
function Layout() {
  const location = useLocation();
  return (
    <>
      <Header />
      {/* key = pathname remounts the page so enter animations replay */}
      <div className="route-stage" key={location.pathname}>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </div>
      <Footer />
    </>
  );
}

/* Floating back-to-top control */
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 620);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      className={`back-to-top ${show ? "is-visible" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
    >
      <Icon name="arrow-up" size={18} />
    </button>
  );
}

function Shell() {
  const { toastMessage, toast } = useStore();
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop mode="shop" />} />
          <Route path="/deals" element={<Shop mode="deals" />} />
          <Route path="/new-arrivals" element={<Shop mode="new" />} />
          <Route path="/best-sellers" element={<Shop mode="best" />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route
          path="/account"
          element={<Suspense fallback={<PageLoader />}><Account /></Suspense>}
        />
        <Route
          path="/admin"
          element={<Suspense fallback={<PageLoader />}><Admin /></Suspense>}
        />
      </Routes>

      <Toast message={toastMessage} onClose={() => toast("")} />
      <QuickView />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <Shell />
      </StoreProvider>
    </BrowserRouter>
  );
}
