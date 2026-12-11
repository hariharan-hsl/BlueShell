import React, { useEffect, useRef, useState } from "react";

/* Scroll-reveal wrapper — adds `.is-visible` once the element enters the
   viewport (IntersectionObserver). Respects prefers-reduced-motion. */
export default function Reveal({ children, as: Tag = "div", delay = 0, y = 26, className = "", once = true, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const node = ref.current;
    if (!node) {
      /* Element didn't forward a ref (e.g. custom `as` component) — never
         leave content hidden behind an observer that can't run. */
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) io.disconnect();
          } else if (!once) setVisible(false);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [once]);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ "--reveal-delay": `${delay}ms`, "--reveal-y": `${y}px` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
