import React, { useEffect, useRef, useState } from "react";

/* Lazy image with fade-in + error fallback.
   Native `loading="lazy"` handles deferment; we add a soft entrance and a
   guaranteed fallback so a dead CDN link never shows a broken icon. */
export default function LazyImage({ src, alt = "", fallback, className = "", eager = false, ...rest }) {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const finalSrc = failed && fallback ? fallback : src;

  useEffect(() => { setLoaded(false); setFailed(false); }, [src]);

  return (
    <img
      ref={ref}
      className={`lazy-img ${loaded ? "is-loaded" : ""} ${className}`}
      src={finalSrc}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => { if (!failed) setFailed(true); }}
      {...rest}
    />
  );
}
