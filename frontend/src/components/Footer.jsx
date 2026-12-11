import React from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";
import Logo from "./Logo";

const columns = [
  {
    title: "Shop",
    links: [
      ["Shop all", "/shop"],
      ["Categories", "/categories"],
      ["New arrivals", "/new-arrivals"],
      ["Best sellers", "/best-sellers"],
      ["Hot deals", "/deals"],
    ],
  },
  {
    title: "We can help",
    links: [
      ["Your orders", "/account#orders"],
      ["Track an order", "/account#tracking"],
      ["Your cart", "/account#cart"],
      ["Wishlist", "/account#wishlist"],
      ["Contact us", "/contact"],
    ],
  },
  {
    title: "About",
    links: [
      ["About BlueShell", "/about"],
      ["Careers", "/about"],
      ["Press", "/about"],
      ["Terms & policies", "/about"],
      ["Privacy", "/about"],
    ],
  },
];

const payments = ["UPI", "Visa", "Mastercard", "RuPay", "Razorpay", "COD"];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-strip">
        <div className="page-wrap footer-strip-grid">
          <div><Icon name="truck" size={22} /><span><b>Free delivery</b><small>On orders over ₹999</small></span></div>
          <div><Icon name="return" size={22} /><span><b>7-day returns</b><small>No questions asked</small></span></div>
          <div><Icon name="shield" size={22} /><span><b>Secure payments</b><small>100% protected checkout</small></span></div>
          <div><Icon name="headset" size={22} /><span><b>Real support</b><small>Every day, 9am–9pm</small></span></div>
        </div>
      </div>

      <div className="page-wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="brand"><Logo size={38} /></Link>
            <p>
              Thoughtful finds for the people, spaces and routines that make up everyday life —
              curated daily, delivered across India.
            </p>
            <div className="footer-social">
              <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer"><Icon name="facebook" size={16} /></a>
              <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer"><Icon name="instagram" size={16} /></a>
              <a href="https://twitter.com" aria-label="X" target="_blank" rel="noreferrer"><Icon name="twitter" size={16} /></a>
              <a href="https://youtube.com" aria-label="YouTube" target="_blank" rel="noreferrer"><Icon name="youtube" size={16} /></a>
            </div>
            <div className="footer-apps">
              <a href="#" className="app-badge" onClick={e => e.preventDefault()}>
                <Icon name="play" size={16} /><span><small>Get it on</small><b>Google Play</b></span>
              </a>
              <a href="#" className="app-badge" onClick={e => e.preventDefault()}>
                <Icon name="spark" size={16} /><span><small>Download on</small><b>App Store</b></span>
              </a>
            </div>
          </div>

          {columns.map(col => (
            <div className="footer-col" key={col.title}>
              <b>{col.title}</b>
              {col.links.map(([label, to]) => (
                <Link to={to} key={label}>{label}</Link>
              ))}
            </div>
          ))}

          <div className="footer-note">
            <span className="eyebrow">GOOD THINGS, FOR EVERYDAY.</span>
            <p>Thanks for finding your way to us.</p>
            <div className="footer-payments">
              {payments.map(p => <span key={p}>{p}</span>)}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} BlueShell Commerce Pvt. Ltd. · Made for everyday.</span>
          <span className="footer-secure"><Icon name="lock" size={14} /> Secure shopping, always</span>
        </div>
      </div>
    </footer>
  );
}
