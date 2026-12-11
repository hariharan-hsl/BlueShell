import React from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import Logo from "../components/Logo";

export default function NotFound() {
  return (
    <main className="page-wrap notfound">
      <span className="nf-code">404</span>
      <Logo size={72} variant="mark" />
      <h1>This page slipped away.</h1>
      <p>The link may be old, or the page moved. Let’s get you back to the good stuff.</p>
      <div className="nf-actions">
        <Link className="button button-blue" to="/">Back to home <Icon name="arrow" size={16} /></Link>
        <Link className="button button-pale" to="/shop">Browse the shop</Link>
      </div>
    </main>
  );
}
