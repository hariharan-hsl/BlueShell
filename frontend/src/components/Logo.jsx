import React from "react";

/* ── BlueShell brand mark ──
   A scallop shell drawn in gradient outline with radiating ribs and a
   shopping-cart badge (bag handle + wheels) centred inside.
   Variants: "mark" (icon only) and "full" (icon + wordmark). */
export function BsMark({ size = 34, className = "", id = "bs" }) {
  const gid = `bs-shell-${id}`;
  return (
    <svg
      className={`shell-mark ${className}`}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="BlueShell"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5ec8ff" />
          <stop offset="52%" stopColor="#2280ee" />
          <stop offset="100%" stopColor="#0d4fc4" />
        </linearGradient>
      </defs>

      {/* shell outline — scalloped rim over a rounded fan body */}
      <g
        fill="none"
        stroke={`url(#${gid})`}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 32 Q1 25.6 7.7 21.6 Q7.2 14.3 15.2 13.2 Q18.2 6.5 26 8.6 Q32 3.7 38 8.6 Q45.8 6.5 48.8 13.2 Q56.8 14.3 56.3 21.6 Q63 25.6 59 32 C58 43 47 52 32 57 C17 52 6 43 5 32 Z" />
        {/* radiating ribs, each ending at a notch in the rim */}
        <path
          strokeWidth="2.2"
          d="M32 57 7.7 21.6 M32 57 15.2 13.2 M32 57 26 8.6 M32 57 38 8.6 M32 57 48.8 13.2 M32 57 56.3 21.6"
        />
      </g>

      {/* shopping cart badge — white cutout keeps the ribs from showing through */}
      <g stroke="#1a6fe0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11.5 25.5 H15.5 L22 31.5" fill="none" />
        <path
          d="M24.5 31 H41.5 A3 3 0 0 1 43.8 33.9 L42.2 40.6 A3 3 0 0 1 38.5 43.5 H27.5 A3 3 0 0 1 23.8 40.6 L22.2 33.9 A3 3 0 0 1 24.5 31 Z"
          fill="#fff"
        />
        <path
          d="M28.5 31 V28 a4.5 4.5 0 0 1 9 0 v3 Z"
          fill="#fff"
        />
        <path d="M27.5 43.5 v1.8 M38.5 43.5 v1.8" fill="none" strokeWidth="2.6" />
        <circle cx="27.5" cy="48.3" r="3.2" fill="#fff" />
        <circle cx="38.5" cy="48.3" r="3.2" fill="#fff" />
      </g>
    </svg>
  );
}

export default function Logo({ size = 34, variant = "full", tone = "dark", href = "/", className = "" }) {
  const wordmark = (
    <span className={`logo-word logo-word--${tone}`}>
      blue<b>shell</b>
    </span>
  );
  return (
    <span className={`logo logo--${variant} ${className}`}>
      <BsMark size={size} id={tone} />
      {variant === "full" && wordmark}
    </span>
  );
}
