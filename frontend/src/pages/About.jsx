import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import LazyImage from "../components/LazyImage";
import Logo from "../components/Logo";
import { EDITORIAL, TEAM } from "../lib";

const stats = [
  { value: 12000, suffix: "+", label: "Products curated" },
  { value: 4.8, suffix: "", label: "Average rating", decimals: 1 },
  { value: 98, suffix: "%", label: "Orders on time" },
  { value: 26, suffix: "+", label: "Cities served daily" },
];

/* Count-up that fires once the number scrolls into view. */
function CountUp({ value, suffix = "", decimals = 0 }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(value); return; }
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1400;
      const step = now => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        setN(value * eased);
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(node);
    return () => io.disconnect();
  }, [value]);

  return (
    <b ref={ref}>
      {decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString("en-IN")}
      {suffix}
    </b>
  );
}

export default function About() {
  return (
    <main className="page-wrap simple-page about-page">
      <div className="about-hero">
        <span className="eyebrow">A LITTLE ABOUT US</span>
        <h1>
          Everyday can be<br />
          <em>a little more special.</em>
        </h1>
        <p>
          BlueShell brings together thoughtful finds for the people, spaces and routines that make
          up everyday life. We believe good design should be useful, good quality should feel
          accessible, and shopping should be a pleasure from the first click to the doorstep.
        </p>
        <div className="about-hero-cta">
          <Link className="button button-blue" to="/shop">Start exploring <Icon name="arrow" size={16} /></Link>
          <Link className="button button-pale" to="/contact">Talk to us</Link>
        </div>
      </div>

      <Reveal className="about-cover">
        <LazyImage src={EDITORIAL.about} alt="A thoughtfully curated collection" />
        <div className="about-cover-card">
          <Logo size={34} />
          <b>Since 2024</b>
          <small>Independent · India-first · Everyday focused</small>
        </div>
      </Reveal>

      <Reveal className="about-stats">
        {stats.map(s => (
          <div key={s.label}>
            <CountUp value={s.value} suffix={s.suffix} decimals={s.decimals || 0} />
            <span>{s.label}</span>
          </div>
        ))}
      </Reveal>

      <div className="about-values">
        <Reveal as="article" delay={0}>
          <span className="value-icon"><Icon name="spark" size={20} /></span>
          <b>Useful, always</b>
          <p>We pick things that earn their place in your daily routine — nothing for the sake of it.</p>
        </Reveal>
        <Reveal as="article" delay={110}>
          <span className="value-icon"><Icon name="shield" size={20} /></span>
          <b>Made to feel good</b>
          <p>Quality and comfort should be part of the everyday, not a once-a-year luxury.</p>
        </Reveal>
        <Reveal as="article" delay={220}>
          <span className="value-icon"><Icon name="headset" size={20} /></span>
          <b>Here for you</b>
          <p>From your first browse to after delivery, real people are on your side.</p>
        </Reveal>
      </div>

      <Reveal className="about-story">
        <div>
          <span className="eyebrow">OUR STORY</span>
          <h2>Small team.<br />Big standards.</h2>
          <p>
            BlueShell started as a shared wishlist between four friends who kept sending each other
            links to things worth owning. Today we curate thousands of products across fashion,
            tech, home and more — with the same rule as day one: would we buy it ourselves?
          </p>
          <p>
            Every listing is reviewed by a human, every order is packed with care, and every
            promise on this page is one we keep.
          </p>
        </div>
        <LazyImage src={EDITORIAL.story} alt="Packing an order at BlueShell" />
      </Reveal>

      <Reveal className="team-block">
        <div className="section-title">
          <div>
            <span className="eyebrow">THE PEOPLE</span>
            <h2>Meet the shell</h2>
          </div>
        </div>
        <div className="team-grid">
          {TEAM.map((m, i) => (
            <Reveal as="article" className="team-card" delay={i * 90} key={m.name}>
              <span className="team-photo">
                <LazyImage src={m.photo} alt={m.name} />
              </span>
              <b>{m.name}</b>
              <small>{m.role}</small>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </main>
  );
}
