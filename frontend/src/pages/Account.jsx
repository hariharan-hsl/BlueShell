import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Icon from "../components/Icon";
import Logo from "../components/Logo";
import ProductGrid from "../components/ProductGrid";
import LazyImage from "../components/LazyImage";
import { useStore } from "../store";
import { LS, money, read, user } from "../lib";

/* ── Account: auth, cart, wishlist, orders, profile, tracking, checkout ── */
export default function Account() {
  const { request, products, cart, setCart, wishlist, setWishlist, toast } = useStore();
  const location = useLocation();

  const [member, setMember] = useState(user);
  const [tab, setTab] = useState(() => location.hash.slice(1) || (user() ? "cart" : "login"));
  const [register, setRegister] = useState(false);
  const [formBusy, setFormBusy] = useState(false);
  const [error, setError] = useState("");
  const [orders, setOrders] = useState([]);
  const [profile, setProfile] = useState(null);
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState("");
  const [payment, setPayment] = useState("COD");
  const [onlineEnabled, setOnlineEnabled] = useState(false);
  const [tracked, setTracked] = useState(null);
  const [trackId, setTrackId] = useState("");
  const [successOrder, setSuccessOrder] = useState(null);

  const productById = id => products.find(p => String(p._id) === String(id));
  const setTabAndHash = id => {
    setTab(id);
    window.history.replaceState(null, "", `/account${id === "login" ? "" : `#${id}`}`);
    setError("");
  };

  const syncServer = async () => {
    const u = user();
    if (!u) return;
    const [c, w, o, p] = await Promise.allSettled([
      request(`/cart/${u._id}`),
      request(`/wishlist?userId=${encodeURIComponent(u._id)}`),
      request(`/orders/user/${u._id}`),
      request("/auth/profile"),
    ]);
    if (c.status === "fulfilled") {
      setCart((c.value.items || []).map(i => ({ id: i.product?._id || i.product, qty: i.quantity })));
      setApplied(c.value.coupon || "");
    }
    if (w.status === "fulfilled") setWishlist(w.value.map(i => String(i._id || i)));
    if (o.status === "fulfilled") setOrders(o.value);
    if (p.status === "fulfilled") setProfile(p.value);
  };

  useEffect(() => {
    if (member) syncServer();
    request("/payments/razorpay/config")
      .then(c => setOnlineEnabled(!!c?.enabled))
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Header links (/account#wishlist, #cart, …) switch tabs on navigation */
  useEffect(() => {
    const h = location.hash.slice(1);
    if (h && h !== tab) {
      setTab(h);
      setError("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.hash]);

  const changeQty = async (id, delta) => {
    try {
      const nextQty = Math.max(1, (cart.find(x => String(x.id) === String(id))?.qty || 1) + delta);
      if (user()) await request(`/cart/${user()._id}/items/${id}`, { method: "PUT", body: JSON.stringify({ quantity: nextQty }) });
      setCart(xs => xs.map(x => (String(x.id) === String(id) ? { ...x, qty: Math.max(1, x.qty + delta) } : x)));
    } catch (e) { toast(e.message); }
  };

  const removeItem = async id => {
    try {
      if (user()) await request(`/cart/${user()._id}/items/${id}`, { method: "DELETE" });
      setCart(xs => xs.filter(x => String(x.id) !== String(id)));
      toast("Removed from cart");
    } catch (e) { toast(e.message); }
  };

  const cartRows = cart.map(i => ({ ...i, product: productById(i.id) })).filter(i => i.product);
  const subtotal = cartRows.reduce((n, i) => n + i.product.price * i.qty, 0);
  const couponRules = { BLUESHELL10: 0.1, WELCOME20: 0.2, SAVE500: 500 };
  const discount = applied
    ? couponRules[applied] < 1
      ? Math.round(subtotal * couponRules[applied])
      : Math.min(couponRules[applied], subtotal)
    : 0;
  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 99;
  const total = Math.max(0, subtotal - discount + shipping);

  const applyCoupon = async () => {
    const code = coupon.trim().toUpperCase();
    if (!couponRules[code]) return toast("That code is not valid.");
    try {
      if (user()) await request("/cart/coupon", { method: "POST", body: JSON.stringify({ userId: user()._id, code }) });
      setApplied(code);
      toast(`${code} applied`);
    } catch (e) { toast(e.message); }
  };

  const mergeGuest = async () => {
    const guest = read(LS.cart, []);
    for (const item of guest) {
      if (item.id && item.qty)
        await request("/cart", {
          method: "POST",
          body: JSON.stringify({ userId: user()?._id, productId: item.id, quantity: item.qty }),
        }).catch(() => {});
    }
    await syncServer();
  };

  const authSubmit = async e => {
    e.preventDefault();
    setFormBusy(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    const body = register
      ? { name: fd.get("name"), email: fd.get("email"), password: fd.get("password") }
      : { email: fd.get("email"), password: fd.get("password") };
    try {
      const data = await request(register ? "/auth/register" : "/auth/login", { method: "POST", auth: false, body: JSON.stringify(body) });
      if (!data.user || !data.token) throw Error(data.message || "Unable to sign in");
      localStorage.setItem(LS.user, JSON.stringify(data.user));
      localStorage.setItem(LS.token, data.token);
      setMember(data.user);
      await mergeGuest();
      toast(register ? "Welcome to BlueShell" : "Signed in successfully");
      if (data.user.role === "admin") window.location.href = "/admin";
      else setTabAndHash("cart");
    } catch (e) {
      setError(e.message);
    } finally {
      setFormBusy(false);
    }
  };

  const logout = async () => {
    try { await request("/auth/logout", { method: "POST" }); } catch { /* ignore */ }
    localStorage.removeItem(LS.user);
    localStorage.removeItem(LS.token);
    localStorage.removeItem(LS.cart);
    localStorage.removeItem(LS.wish);
    setMember(null);
    setCart([]);
    setWishlist([]);
    setOrders([]);
    setTabAndHash("login");
  };

  const profileSubmit = async e => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try {
      const p = await request("/auth/profile", {
        method: "PUT",
        body: JSON.stringify({
          name: fd.get("name"),
          phone: fd.get("phone"),
          address: { street: fd.get("street"), city: fd.get("city"), state: fd.get("state"), pincode: fd.get("pincode") },
        }),
      });
      setProfile(p);
      localStorage.setItem(LS.user, JSON.stringify({ ...member, name: p.name }));
      setMember({ ...member, name: p.name });
      toast("Profile updated");
    } catch (e) { toast(e.message); }
  };

  const loadRazorpay = () =>
    window.Razorpay
      ? Promise.resolve()
      : new Promise((resolve, reject) => {
          const s = document.createElement("script");
          s.src = "https://checkout.razorpay.com/v1/checkout.js";
          s.onload = resolve;
          s.onerror = reject;
          document.head.appendChild(s);
        });

  const checkout = async e => {
    e.preventDefault();
    if (!member) return setTabAndHash("login");
    setFormBusy(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    const shippingAddress = {
      name: fd.get("name"), phone: fd.get("phone"), street: fd.get("street"),
      city: fd.get("city"), state: fd.get("state"), pincode: fd.get("pincode"),
    };
    try {
      const order = await request("/orders", { method: "POST", body: JSON.stringify({ shippingAddress, paymentMethod: payment }) });
      if (payment === "COD") {
        await request("/payments", { method: "POST", body: JSON.stringify({ orderId: order._id, paymentMethod: "COD", paymentDetails: {} }) }).catch(() => {});
        setSuccessOrder(order);
        setCart([]);
        localStorage.setItem(LS.cart, "[]");
        setTabAndHash("success");
        await syncServer();
        return;
      }
      const rz = await request("/payments/razorpay/order", { method: "POST", body: JSON.stringify({ orderId: order._id }) });
      await loadRazorpay();
      const modal = new window.Razorpay({
        key: rz.keyId,
        amount: rz.amount,
        currency: rz.currency,
        name: rz.name,
        description: `Order #${String(order._id).slice(-8)}`,
        order_id: rz.razorpayOrderId,
        prefill: rz.prefill,
        theme: { color: "#2874f0" },
        handler: async response => {
          try {
            const paid = await request("/payments/razorpay/verify", {
              method: "POST",
              body: JSON.stringify({
                orderId: order._id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            setSuccessOrder(paid);
            setCart([]);
            setTabAndHash("success");
            await syncServer();
          } catch (err) {
            toast(err.message);
            setTabAndHash("orders");
          }
        },
      });
      modal.on("payment.failed", err => toast(err?.error?.description || "Payment failed"));
      modal.open();
      setCart([]);
      localStorage.setItem(LS.cart, "[]");
    } catch (e) {
      setError(e.message);
    } finally {
      setFormBusy(false);
    }
  };

  const retryPayment = async order => {
    try {
      const rz = await request("/payments/razorpay/order", { method: "POST", body: JSON.stringify({ orderId: order._id }) });
      await loadRazorpay();
      const modal = new window.Razorpay({
        key: rz.keyId, amount: rz.amount, currency: rz.currency, name: rz.name,
        order_id: rz.razorpayOrderId, prefill: rz.prefill,
        handler: async r => {
          try {
            await request("/payments/razorpay/verify", {
              method: "POST",
              body: JSON.stringify({
                orderId: order._id,
                razorpay_order_id: r.razorpay_order_id,
                razorpay_payment_id: r.razorpay_payment_id,
                razorpay_signature: r.razorpay_signature,
              }),
            });
            toast("Payment confirmed");
            await syncServer();
          } catch (e) { toast(e.message); }
        },
      });
      modal.open();
    } catch (e) { toast(e.message); }
  };

  const cancelOrder = async id => {
    try {
      await request(`/orders/${id}/status`, { method: "PATCH", body: JSON.stringify({ status: "Cancelled" }) });
      toast("Order cancelled");
      await syncServer();
    } catch (e) { toast(e.message); }
  };

  const track = async e => {
    e.preventDefault();
    try {
      setTracked(await request(`/orders/${trackId.trim()}`));
    } catch (e) {
      setTracked(null);
      toast(e.message);
    }
  };

  const title = {
    cart: "Your cart", wishlist: "Your wishlist", orders: "Order history", profile: "Your profile",
    tracking: "Track an order", checkout: "Checkout", success: "Order confirmed", invoice: "Order invoice",
    login: register ? "Create an account" : "Welcome back",
  }[tab] || "Your account";

  /* ── Signed out: auth screen ── */
  if (!member) {
    return (
      <main className="auth-page">
        <Link to="/" className="brand"><Logo size={38} /></Link>
        <section className="auth-card">
          <span className="eyebrow">YOUR BLUESHELL ACCOUNT</span>
          <h1>{register ? "A good place to start." : "Welcome back."}</h1>
          <p>
            {register
              ? "Create an account to keep your favourites and orders together."
              : "Sign in to see your orders, saved picks and account details."}
          </p>
          <form onSubmit={authSubmit} className="management-form">
            {register && <label>Your name<input name="name" required autoComplete="name" /></label>}
            <label>Email address<input type="email" name="email" required autoComplete="email" /></label>
            <label>Password<input type="password" name="password" minLength="6" required autoComplete={register ? "new-password" : "current-password"} /></label>
            {error && <p className="form-error">{error}</p>}
            <button className="button button-blue" disabled={formBusy}>
              {formBusy ? (register ? "Creating account…" : "Signing in…") : (register ? "Create account" : "Sign in")}
              <Icon name="arrow" size={17} />
            </button>
          </form>
          <p className="auth-switch">
            {register ? "Already have an account?" : "New to BlueShell?"}{" "}
            <button onClick={() => { setRegister(!register); setError(""); }}>
              {register ? "Sign in" : "Create an account"}
            </button>
          </p>
          <Link className="auth-guest" to="/shop">Continue shopping as a guest <Icon name="arrow" size={14} /></Link>
        </section>
      </main>
    );
  }

  /* ── Signed in: account workspace ── */
  return (
    <>
      <header className="management-header">
        <Link to="/" className="brand"><Logo size={32} /></Link>
        <div>
          <span>Hi, {member.name?.split(" ")[0]}</span>
          <button onClick={logout}><Icon name="logout" size={14} /> Sign out</button>
        </div>
      </header>

      <main className="management-wrap">
        <aside className="management-sidebar">
          <small>MY ACCOUNT</small>
          {[["cart", "Cart"], ["wishlist", "Wishlist"], ["orders", "Orders"], ["tracking", "Track order"], ["profile", "Profile"]].map(([id, label]) => (
            <button key={id} onClick={() => setTabAndHash(id)} className={tab === id ? "active" : ""}>
              {label}
              {id === "cart" && <i>{cart.reduce((n, x) => n + x.qty, 0)}</i>}
              {id === "wishlist" && <i>{wishlist.length}</i>}
            </button>
          ))}
        </aside>

        <section className="management-content">
          <div className="management-title">
            <div>
              <span className="eyebrow">MY BLUESHELL</span>
              <h1>{title}</h1>
            </div>
            <div className="management-title-actions">
              <Link className="button button-pale" to="/shop">Continue shopping</Link>
              {member.role === "admin" && <Link className="button button-blue" to="/admin">Admin dashboard</Link>}
            </div>
          </div>

          {tab === "cart" && (
            <div className="account-columns">
              <div className="account-list">
                {cartRows.length ? (
                  cartRows.map(({ product: p, qty }) => (
                    <article className="account-item" key={p._id}>
                      <LazyImage src={p.image} alt={p.name} fallback={undefined} />
                      <div>
                        <small>{p.category}</small>
                        <b>{p.name}</b>
                        <strong>{money(p.price * qty)}</strong>
                        <div className="quantity-control">
                          <button onClick={() => changeQty(p._id, -1)} aria-label="Decrease quantity">−</button>
                          <span>{qty}</span>
                          <button onClick={() => changeQty(p._id, 1)} aria-label="Increase quantity">+</button>
                          <button className="remove-item" onClick={() => removeItem(p._id)}>Remove</button>
                        </div>
                      </div>
                    </article>
                  ))
                ) : (
                  <Empty title="Your cart is empty" link="/shop" cta="Explore the shop" />
                )}
              </div>

              <aside className="summary-card">
                <h2>Order summary</h2>
                <div><span>Subtotal</span><b>{money(subtotal)}</b></div>
                {discount > 0 && <div className="green"><span>Discount ({applied})</span><b>−{money(discount)}</b></div>}
                <div><span>Delivery</span><b>{shipping ? money(shipping) : "Free"}</b></div>
                <div className="summary-total"><b>Total</b><b>{money(total)}</b></div>
                <div className="coupon-row">
                  <input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Coupon code" aria-label="Coupon code" />
                  <button onClick={applyCoupon}>Apply</button>
                </div>
                <small>Try BLUESHELL10, WELCOME20 or SAVE500</small>
                <button
                  className="button button-blue full"
                  disabled={!cartRows.length}
                  onClick={() => (member ? setTabAndHash("checkout") : setTabAndHash("login"))}
                >
                  Continue to checkout <Icon name="arrow" size={16} />
                </button>
              </aside>
            </div>
          )}

          {tab === "wishlist" && (
            <ProductGrid
              products={products.filter(p => wishlist.includes(String(p._id)))}
              loading={false}
            />
          )}

          {tab === "orders" && (
            <div className="orders-list">
              {orders.length ? (
                orders.map(o => (
                  <article className="order-card" key={o._id}>
                    <header>
                      <span>ORDER #{String(o._id).slice(-8).toUpperCase()}</span>
                      <b className="status-pill">{o.status}</b>
                    </header>
                    <div className="order-products">
                      {o.orderItems?.map(i => (
                        <div key={i._id || i.product}>
                          <LazyImage src={i.image} alt="" />
                          <span>{i.name}<small>Qty {i.quantity}</small></span>
                          <b>{money(i.price * i.quantity)}</b>
                        </div>
                      ))}
                    </div>
                    <footer>
                      <span>{o.paymentMethod} · {o.paymentStatus}</span>
                      <b>{money(o.totalPrice)}</b>
                      {o.paymentMethod === "Online" && o.paymentStatus !== "Success" && (
                        <button onClick={() => retryPayment(o)}>Pay now</button>
                      )}
                      {!["Delivered", "Cancelled"].includes(o.status) && (
                        <button onClick={() => cancelOrder(o._id)}>Cancel order</button>
                      )}
                      <button onClick={() => { setTracked(o); setTabAndHash("tracking"); }}>Track</button>
                      <button onClick={() => { setTracked(o); setTabAndHash("invoice"); }}>Invoice</button>
                    </footer>
                  </article>
                ))
              ) : (
                <Empty title="No orders yet" link="/shop" cta="Find something you love" />
              )}
            </div>
          )}

          {tab === "profile" && (
            <form className="profile-form management-form" onSubmit={profileSubmit}>
              <label>Full name<input name="name" defaultValue={profile?.name || member.name || ""} required /></label>
              <label>Email address<input value={profile?.email || member.email || ""} disabled /></label>
              <label>Phone<input name="phone" defaultValue={profile?.phone || ""} /></label>
              <label>Street address<input name="street" defaultValue={profile?.address?.street || ""} /></label>
              <label>City<input name="city" defaultValue={profile?.address?.city || ""} /></label>
              <label>State<input name="state" defaultValue={profile?.address?.state || ""} /></label>
              <label>PIN code<input name="pincode" defaultValue={profile?.address?.pincode || ""} /></label>
              <button className="button button-blue">Save changes</button>
            </form>
          )}

          {tab === "tracking" && (
            <div className="track-panel">
              <form onSubmit={track}>
                <label>Order ID<input value={trackId} onChange={e => setTrackId(e.target.value)} placeholder="Paste your order ID" required /></label>
                <button className="button button-blue">Track order <Icon name="arrow" size={16} /></button>
              </form>
              {tracked && (
                <article className="order-card">
                  <header>
                    <span>ORDER #{String(tracked._id).slice(-8).toUpperCase()}</span>
                    <b className="status-pill">{tracked.status}</b>
                  </header>
                  <p>{tracked.shippingAddress?.name} · {tracked.shippingAddress?.city}</p>
                  <p>{tracked.paymentMethod} · {tracked.paymentStatus} · {money(tracked.totalPrice)}</p>
                  <div className="track-steps">
                    {["Pending", "Confirmed", "Shipped", "Delivered"].map(s => (
                      <span key={s} className={["Pending", "Confirmed", "Shipped", "Delivered"].indexOf(tracked.status) >= ["Pending", "Confirmed", "Shipped", "Delivered"].indexOf(s) ? "done" : ""}>
                        <i><Icon name="check" size={11} /></i>{s}
                      </span>
                    ))}
                  </div>
                </article>
              )}
            </div>
          )}

          {tab === "invoice" && tracked && (
            <div className="invoice-panel">
              <div className="invoice-heading">
                <div><Logo size={30} /><small>ORDER INVOICE</small></div>
                <button className="button button-pale print-hide" onClick={() => window.print()}>Print invoice</button>
              </div>
              <div className="invoice-meta">
                <div><small>INVOICE NUMBER</small><b>BS-{String(tracked._id).slice(-10).toUpperCase()}</b></div>
                <div><small>ORDER DATE</small><b>{new Date(tracked.createdAt).toLocaleDateString("en-IN")}</b></div>
                <div><small>PAYMENT</small><b>{tracked.paymentMethod} · {tracked.paymentStatus}</b></div>
              </div>
              <h2>Deliver to</h2>
              <p>
                {tracked.shippingAddress?.name}<br />
                {tracked.shippingAddress?.street}, {tracked.shippingAddress?.city}, {tracked.shippingAddress?.state} {tracked.shippingAddress?.pincode}<br />
                {tracked.shippingAddress?.phone}
              </p>
              <div className="invoice-lines">
                {tracked.orderItems?.map(item => (
                  <div key={item._id || item.product}>
                    <span>{item.name} × {item.quantity}</span>
                    <b>{money(item.price * item.quantity)}</b>
                  </div>
                ))}
              </div>
              <div className="invoice-total">
                <span>Items total</span><b>{money(tracked.itemsPrice)}</b>
                <span>Delivery</span><b>{tracked.deliveryFee ? money(tracked.deliveryFee) : "Free"}</b>
                {tracked.discountAmount > 0 && (<><span>Discount</span><b>−{money(tracked.discountAmount)}</b></>)}
                <strong>Total paid</strong><strong>{money(tracked.totalPrice)}</strong>
              </div>
              <button className="button button-pale print-hide" onClick={() => setTabAndHash("orders")}>Back to orders</button>
            </div>
          )}

          {tab === "checkout" && (
            <form className="checkout-form" onSubmit={checkout}>
              <div className="checkout-fields">
                <h2>Delivery details</h2>
                {[["name", "Full name", profile?.name || member.name], ["email", "Email", member.email], ["phone", "Phone", profile?.phone],
                  ["street", "Street address", profile?.address?.street], ["city", "City", profile?.address?.city],
                  ["state", "State", profile?.address?.state], ["pincode", "PIN code", profile?.address?.pincode]].map(([n, l, v]) => (
                  <label key={n}>{l}<input name={n} type={n === "email" ? "email" : "text"} required defaultValue={v || ""} /></label>
                ))}
                <h2>Payment method</h2>
                <label className="payment-choice">
                  <input type="radio" checked={payment === "COD"} onChange={() => setPayment("COD")} /> Cash on delivery
                </label>
                {onlineEnabled && (
                  <label className="payment-choice">
                    <input type="radio" checked={payment === "Online"} onChange={() => setPayment("Online")} /> Pay securely online (UPI / card)
                  </label>
                )}
              </div>

              <aside className="summary-card">
                <h2>Your order</h2>
                {cartRows.map(({ product: p, qty }) => (
                  <div key={p._id}><span>{p.name} × {qty}</span><b>{money(p.price * qty)}</b></div>
                ))}
                <div><span>Delivery</span><b>{shipping ? money(shipping) : "Free"}</b></div>
                <div className="summary-total"><b>Total</b><b>{money(total)}</b></div>
                {error && <p className="form-error">{error}</p>}
                <button className="button button-blue full" disabled={formBusy || !cartRows.length}>
                  {formBusy ? "Processing…" : `Place order · ${money(total)}`}
                </button>
                <small className="secure-note"><Icon name="lock" size={12} /> Secured by Razorpay & BlueShell</small>
              </aside>
            </form>
          )}

          {tab === "success" && (
            <div className="success-panel">
              <span className="success-check"><Icon name="check" size={25} /></span>
              <h2>Thanks, {member.name?.split(" ")[0]}.</h2>
              <p>Your order is confirmed and we’ll keep you posted as it moves along.</p>
              {successOrder && <p>Order #{String(successOrder._id).slice(-8).toUpperCase()} · {money(successOrder.totalPrice)}</p>}
              <div>
                <button className="button button-blue" onClick={() => setTabAndHash("orders")}>View your orders</button>
                <Link className="button button-pale" to="/shop">Keep browsing</Link>
              </div>
            </div>
          )}
        </section>
      </main>
    </>
  );
}

function Empty({ title, link, cta }) {
  return (
    <div className="empty-account">
      <span><Icon name="bag" size={25} /></span>
      <h2>{title}</h2>
      <Link className="button button-pale" to={link}>{cta} <Icon name="arrow" size={15} /></Link>
    </div>
  );
}
