import React, { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import LazyImage from "../components/LazyImage";
import { useStore } from "../store";
import { EDITORIAL } from "../lib";

const FAQS = [
  ["Where is my order?", "Open Orders in your account — every shipment shows a live status, or paste the ID on the track page."],
  ["How do returns work?", "You have 7 days from delivery. Raise it from your order and we schedule a free pickup."],
  ["Which payment methods work?", "UPI, cards, netbanking and Razorpay online payments — plus cash on delivery on eligible pincodes."],
];

export default function Contact() {
  const { request, toast } = useStore();
  const [busy, setBusy] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const submit = async e => {
    e.preventDefault();
    setBusy(true);
    const form = e.currentTarget;
    const f = new FormData(form);
    try {
      await request("/contact", {
        method: "POST",
        body: JSON.stringify({
          name: f.get("name"),
          email: f.get("email"),
          subject: f.get("subject"),
          message: f.get("message"),
        }),
      });
      toast("Message sent — our team will be in touch.");
      form.reset();
    } catch (err) {
      toast(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="page-wrap contact-page">
      <section className="contact-intro">
        <span className="eyebrow">WE’RE HERE FOR YOU</span>
        <h1>Let’s talk.</h1>
        <p>
          Questions about an order, need help choosing, or just want to say hello? Send us a note —
          we usually reply within one business day.
        </p>
        <div className="contact-cards">
          <div className="contact-card">
            <span><Icon name="headset" size={20} /></span>
            <b>Customer care</b>
            <small>9am – 9pm, every day</small>
            <a href="mailto:care@blueshell.in">care@blueshell.in</a>
          </div>
          <div className="contact-card">
            <span><Icon name="phone" size={20} /></span>
            <b>Order support</b>
            <small>Keep your order ID handy</small>
            <a href="tel:+918000012345">+91 80000 12345</a>
          </div>
          <div className="contact-card">
            <span><Icon name="pin" size={20} /></span>
            <b>Studio address</b>
            <small>Level 4, Shell House, Indiranagar</small>
            <span>Bengaluru 560038, KA</span>
          </div>
        </div>
      </section>

      <div className="contact-body">
        <Reveal as="form" className="contact-form" onSubmit={submit}>
          <h2>Send us a note</h2>
          <label>Your name
            <input name="name" required placeholder="How should we address you?" />
          </label>
          <label>Email address
            <input type="email" name="email" required placeholder="you@example.com" />
          </label>
          <label>What can we help with?
            <select name="subject">
              <option>Order question</option>
              <option>Product question</option>
              <option>Returns and exchanges</option>
              <option>Something else</option>
            </select>
          </label>
          <label>Your message
            <textarea name="message" rows="5" required placeholder="Tell us a little more..." />
          </label>
          <button className="button button-blue" disabled={busy}>
            {busy ? "Sending…" : <>Send message <Icon name="send" size={16} /></>}
          </button>
        </Reveal>

        <div className="contact-side">
          <Reveal className="contact-photo">
            <LazyImage src={EDITORIAL.contact} alt="BlueShell support team" />
          </Reveal>
          <Reveal className="faq-block">
            <h3>Quick answers</h3>
            {FAQS.map(([q, a], i) => (
              <div className={`faq-item ${openFaq === i ? "is-open" : ""}`} key={q}>
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>
                  {q} <Icon name="chevron-down" size={16} />
                </button>
                <div className="faq-answer"><p>{a}</p></div>
              </div>
            ))}
            <Link className="text-link" to="/account#orders">Track an existing order <Icon name="arrow" size={15} /></Link>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
