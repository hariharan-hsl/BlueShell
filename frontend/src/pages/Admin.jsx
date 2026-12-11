import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import Logo from "../components/Logo";
import LazyImage from "../components/LazyImage";
import { useStore } from "../store";
import { applySitePreferences, LS, money, read, SITE_PREFERENCE_KEY, SITE_THEMES, user } from "../lib";

const NAV = [
  ["overview", "Overview", "spark"], ["products", "Products", "package"], ["orders", "Orders", "refresh"],
  ["customers", "Customers", "user"], ["categories", "Categories", "grid"], ["banners", "Banners", "eye"],
  ["payments", "Payments", "card"], ["carts", "Carts", "bag"], ["wishlists", "Wishlists", "heartOutline"],
  ["settings", "Settings", "settings"],
];
const DASHBOARD_TEMPLATES = [
  { id: "modern", label: "Modern" },
  { id: "executive", label: "Executive" },
  { id: "analytics", label: "Analytics" },
  { id: "compact", label: "Compact" },
];

const PATHS = {
  overview: "/admin/stats",
  products: "/products?status=All&limit=100",
  orders: "/orders",
  customers: "/customers",
  categories: "/categories/all",
  banners: "/banners/all",
  payments: "/payments/all",
  carts: "/cart",
  wishlists: "/wishlist/all",
  settings: "/settings",
};

const FORM_FIELDS = {
  products: [
    ["name", "Name", "text"], ["brand", "Brand", "text"], ["category", "Category", "text"],
    ["description", "Description", "text"], ["price", "Price", "number"], ["oldPrice", "Old price", "number"],
    ["discount", "Discount %", "number"], ["stock", "Stock", "number"], ["image", "Image URL", "url"], ["badge", "Badge", "text"],
  ],
  categories: [["name", "Name", "text"], ["description", "Description", "text"], ["image", "Image URL", "url"], ["displayOrder", "Display order", "number"]],
  banners: [
    ["title", "Title", "text"], ["subtitle", "Subtitle", "text"], ["description", "Description", "text"],
    ["image", "Image URL", "url"], ["buttonText", "Button text", "text"], ["buttonUrl", "Button URL", "text"],
    ["displayOrder", "Display order", "number"],
  ],
};

const STAT_KEYS = ["totalProducts", "totalOrders", "totalCustomers", "totalRevenue", "pendingOrders", "completedOrders", "lowStockProducts", "cartItems"];
const ORDER_STATUSES = ["Pending", "Confirmed", "Processing", "Shipped", "Out for Delivery", "Delivered", "Cancelled"];

/* ── Admin workspace ── */
export default function Admin() {
  const { request, toast } = useStore();
  const [admin, setAdmin] = useState(user);
  const [tab, setTab] = useState("overview");
  const [data, setData] = useState([]);
  const [stats, setStats] = useState(null);
  const [busy, setBusy] = useState(false);
  const [modal, setModal] = useState(null);
  const [details, setDetails] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState(() => new Set());
  const [preferences, setPreferences] = useState(() => {
    const saved = read(SITE_PREFERENCE_KEY, {});
    return {
      theme: SITE_THEMES.some(theme => theme.id === saved.theme) ? saved.theme : "ocean",
      textSize: ["comfortable", "large", "extra-large"].includes(saved.textSize) ? saved.textSize : "comfortable",
      bold: Boolean(saved.bold),
      template: DASHBOARD_TEMPLATES.some(template => template.id === saved.template) ? saved.template : "modern",
    };
  });

  useEffect(() => {
    applySitePreferences(preferences);
    try {
      localStorage.setItem(SITE_PREFERENCE_KEY, JSON.stringify(preferences));
    } catch (e) {
      toast("Could not save dashboard appearance on this device.");
    }
  }, [preferences, toast]);

  const load = async key => {
    setBusy(true);
    try {
      const result = await request(PATHS[key]);
      if (key === "overview") setStats(result);
      else setData(Array.isArray(result) ? result : result?.items || result?.products || []);
    } catch (e) {
      toast(e.message);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    setSelectedIds(new Set());
    if (admin?.role !== "admin") return;
    load(tab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, admin]);

  if (!admin || admin.role !== "admin") {
    return (
      <main className="auth-page">
        <Link to="/" className="brand"><Logo size={36} /></Link>
        <section className="auth-card">
          <span className="eyebrow">BLUESHELL ADMIN</span>
          <h1>Sign in to continue.</h1>
          <p>Admin access is required to open the dashboard.</p>
          <Link className="button button-blue" to="/account">Go to sign in <Icon name="arrow" size={16} /></Link>
        </section>
      </main>
    );
  }

  const deleteRow = async row => {
    const endpoint = { products: `/products/${row._id}`, customers: `/customers/${row._id}`, categories: `/categories/${row._id}`, banners: `/banners/${row._id}`, orders: `/orders/${row._id}` }[tab];
    if (!endpoint || !confirm(`Delete this ${tab.slice(0, -1)}?`)) return;
    try {
      await request(endpoint, { method: "DELETE" });
      toast("Deleted");
      load(tab);
    } catch (e) { toast(e.message); }
  };

  const saveEntity = async e => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const body = Object.fromEntries(fd);
    for (const k of ["price", "oldPrice", "discount", "stock", "rating", "reviews", "displayOrder"])
      if (body[k] !== undefined && body[k] !== "") body[k] = Number(body[k]);
    try {
      const endpoint = modal.id ? `/${tab}/${modal.id}` : `/${tab}`;
      await request(endpoint, { method: modal.id ? "PUT" : "POST", body: JSON.stringify(body) });
      setModal(null);
      toast("Saved");
      load(tab);
    } catch (e) { toast(e.message); }
  };

  const updateStatus = async (id, status) => {
    const endpoint = tab === "orders" ? `/orders/${id}/status` : tab === "payments" ? `/payments/${id}/status` : null;
    if (!endpoint) return;
    try {
      await request(endpoint, { method: "PATCH", body: JSON.stringify({ status }) });
      toast("Status updated");
      load(tab);
    } catch (e) { toast(e.message); }
  };

  const exportCsv = rows => {
    if (!rows.length) {
      toast("There are no records to export.");
      return;
    }
    const columns = [...new Set(rows.flatMap(row => Object.keys(row).filter(key => !key.startsWith("__"))))];
    const csvValue = value => {
      const text = value == null ? "" : typeof value === "object" ? JSON.stringify(value) : String(value);
      return `"${(/^[\s]*[=+\-@]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`;
    };
    const csv = [columns.map(csvValue).join(","), ...rows.map(row => columns.map(key => csvValue(row[key])).join(","))].join("\r\n");
    const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `blueshell-${tab}-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  const updateSelectedStatus = async status => {
    const ids = [...selectedIds];
    if (!ids.length || !["products", "categories", "banners"].includes(tab)) return;
    setBusy(true);
    const results = await Promise.allSettled(ids.map(id =>
      request(`/${tab}/${id}`, { method: "PATCH", body: JSON.stringify({ status }) })
    ));
    const failed = results.filter(result => result.status === "rejected").length;
    setSelectedIds(new Set());
    await load(tab);
    if (failed) toast(`${ids.length - failed} updated; ${failed} failed. Please retry the failed records.`);
    else toast(`${ids.length} records ${status.toLowerCase()}.`);
  };

  const renderRow = row => {
    const name = row.name || row.title || row.user?.name || row.shippingAddress?.name || row._id?.slice(-10);
    return (
      <article className={`admin-row${tab !== "overview" ? " admin-row--selectable" : ""}`} key={row._id || name}>
        {tab !== "overview" && row._id && (
          <input
            className="admin-row-select"
            type="checkbox"
            checked={selectedIds.has(String(row._id))}
            onChange={e => setSelectedIds(current => {
              const next = new Set(current);
              if (e.target.checked) next.add(String(row._id));
              else next.delete(String(row._id));
              return next;
            })}
            aria-label={`Select ${name}`}
          />
        )}
        <div className="admin-row-main">
          {row.image && <LazyImage src={row.image} alt="" />}
          <div>
            <b>{name}</b>
            <small>{row.category || row.user?.email || row.email || row.paymentMethod || row.description || row.status || "BlueShell record"}</small>
          </div>
        </div>
        <strong>
          {row.price != null ? money(row.price)
            : row.totalPrice != null ? money(row.totalPrice)
            : row.amount != null ? money(row.amount)
            : row.items?.length != null ? `${row.items.length} items` : ""}
        </strong>
        <span className="status-pill">{row.status || row.paymentStatus || "Active"}</span>
        <div className="admin-row-actions">
          <button onClick={() => setDetails(row)}>View</button>
          {["products", "categories", "banners"].includes(tab) && (
            <button onClick={() => setModal({ id: row._id, row })}>Edit</button>
          )}
          {tab === "orders" && (
            <select value={row.status} onChange={e => updateStatus(row._id, e.target.value)}>
              {ORDER_STATUSES.map(s => <option key={s}>{s}</option>)}
            </select>
          )}
          {tab === "payments" && row.provider !== "razorpay" && row.status === "Pending" && (
            <button onClick={() => request(`/payments/${row._id}/verify`, { method: "PATCH" }).then(() => load(tab)).catch(e => toast(e.message))}>
              Verify
            </button>
          )}
          {["products", "customers", "categories", "banners", "orders"].includes(tab) && (
            <button className="danger-text" onClick={() => deleteRow(row)}>Delete</button>
          )}
        </div>
      </article>
    );
  };

  const filtered = data.filter(x => JSON.stringify(x).toLowerCase().includes(search.toLowerCase()));
  const selectableRows = filtered.filter(row => row._id);
  const allVisibleSelected = selectableRows.length > 0 && selectableRows.every(row => selectedIds.has(String(row._id)));
  const setPreference = (key, value) => setPreferences(current => ({ ...current, [key]: value }));

  return (
    <>
      <header className={`management-header admin-top${preferences.theme === "dark" ? " admin-top--dark" : ""}`}>
        <Link to="/" className="brand">
          <Logo size={30} /><small>ADMIN</small>
        </Link>
        <div>
          <Link to="/shop">View storefront</Link>
          <span>{admin.name}</span>
          <button
            onClick={() => {
              localStorage.removeItem(LS.token);
              localStorage.removeItem(LS.user);
              window.location.href = "/account";
            }}
          >
            <Icon name="logout" size={14} /> Sign out
          </button>
        </div>
      </header>

      <div className="admin-layout" data-theme={preferences.theme} data-text-size={preferences.textSize} data-bold={preferences.bold} data-template={preferences.template}>
        <aside className="admin-sidebar">
          <Link className="admin-sidebar-brand" to="/" aria-label="BlueShell home">
            <Logo size={32} tone="light" />
            <span>ADMIN WORKSPACE</span>
          </Link>
          <small>WORKSPACE</small>
          {NAV.map(([id, label, icon]) => (
            <button key={id} className={tab === id ? "active" : ""} onClick={() => { setTab(id); setSearch(""); }}>
              <Icon name={icon} size={16} />
              <span>{label}</span>
            </button>
          ))}
        </aside>

        <main className="admin-main">
          <section className="admin-appearance" aria-label="Dashboard appearance">
            <div className="admin-appearance-heading">
              <span><b>Dashboard appearance</b><small>Choose a workspace color and reading style</small></span>
              <Icon name="settings" size={18} />
            </div>
            <div className="admin-appearance-controls">
              <div className="admin-theme-options" role="group" aria-label="Dashboard color theme">
                {SITE_THEMES.map(theme => (
                  <button
                    key={theme.id}
                    type="button"
                    className={preferences.theme === theme.id ? "is-selected" : ""}
                    onClick={() => setPreference("theme", theme.id)}
                    aria-pressed={preferences.theme === theme.id}
                  >
                    <i style={{ "--theme-swatch": theme.color }} />{theme.label}
                  </button>
                ))}
              </div>
              <label className="admin-text-size">
                Template
                <select value={preferences.template} onChange={e => setPreference("template", e.target.value)} aria-label="Dashboard template">
                  {DASHBOARD_TEMPLATES.map(template => <option key={template.id} value={template.id}>{template.label}</option>)}
                </select>
              </label>
              <label className="admin-text-size">
                Text size
                <select value={preferences.textSize} onChange={e => setPreference("textSize", e.target.value)}>
                  <option value="comfortable">Comfortable</option>
                  <option value="large">Large</option>
                  <option value="extra-large">Extra large</option>
                </select>
              </label>
              <label className="admin-bold-toggle">
                <input type="checkbox" checked={preferences.bold} onChange={e => setPreference("bold", e.target.checked)} />
                <span>Bold text</span>
              </label>
            </div>
          </section>
          <div className="admin-heading">
            <div>
              <span className="eyebrow">BLUESHELL MANAGEMENT</span>
              <h1>{NAV.find(x => x[0] === tab)?.[1]}</h1>
              <p>Manage your store and keep things moving.</p>
            </div>
            {["products", "categories", "banners"].includes(tab) && (
              <button className="button button-blue" onClick={() => setModal({ id: null, row: {} })}>
                Add {tab.slice(0, -1)} <Icon name="arrow" size={16} />
              </button>
            )}
          </div>

          {tab === "overview" ? (
            <div className="admin-overview" data-template={preferences.template}>
              <div className="stat-grid">
                {Object.entries(stats?.stats || {})
                  .filter(([k]) => STAT_KEYS.includes(k))
                  .map(([k, v]) => (
                    <article key={k}>
                      <small>{k.replace(/([A-Z])/g, " $1")}</small>
                      <b>{k === "totalRevenue" ? money(v) : v}</b>
                    </article>
                  ))}
              </div>
              <section className="admin-panel admin-chart-panel">
                {stats ? <SalesChart data={stats.revenueTrend || []} /> : <p className="admin-loading">Loading sales trend…</p>}
              </section>
              <section className="admin-panel admin-recent-orders">
                <div className="admin-section-heading">
                  <div><span className="eyebrow">LATEST ACTIVITY</span><h2>Recent orders</h2></div>
                  <button type="button" onClick={() => setTab("orders")}>View all</button>
                </div>
                {stats?.recentOrders?.length
                  ? stats.recentOrders.map(renderRow)
                  : stats ? <p className="admin-loading">No orders yet.</p> : <p className="admin-loading">Loading…</p>}
              </section>
            </div>
          ) : tab === "settings" ? (
            <AdminSettings request={request} toast={toast} />
          ) : (
            <section className="admin-panel">
              <div className="admin-panel-tools">
                <h2>{filtered.length} records</h2>
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder={`Search ${tab}`} aria-label={`Search ${tab}`} />
              </div>
              <div className="admin-bulk-tools">
                <label>
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={e => setSelectedIds(current => {
                      const next = new Set(current);
                      selectableRows.forEach(row => e.target.checked ? next.add(String(row._id)) : next.delete(String(row._id)));
                      return next;
                    })}
                    aria-label="Select all visible records"
                  />
                  Select visible ({selectedIds.size} selected)
                </label>
                {["products", "categories", "banners"].includes(tab) && (
                  <select
                    value=""
                    disabled={!selectedIds.size || busy}
                    onChange={e => { if (e.target.value) updateSelectedStatus(e.target.value); }}
                    aria-label="Bulk update status"
                  >
                    <option value="">Bulk status…</option>
                    <option value="Active">Set active</option>
                    <option value="Disabled">Disable</option>
                  </select>
                )}
                <button type="button" disabled={!selectedIds.size} onClick={() => exportCsv(data.filter(row => selectedIds.has(String(row._id))))}>
                  Export selected
                </button>
                <button type="button" onClick={() => exportCsv(filtered)}>Export filtered</button>
              </div>
              {busy ? (
                <p className="admin-loading">Loading…</p>
              ) : filtered.length ? (
                filtered.map(renderRow)
              ) : (
                <p className="admin-loading">Nothing here yet.</p>
              )}
            </section>
          )}

          {["products", "categories", "banners"].includes(tab) && modal && (
            <div className="modal-backdrop" onClick={() => setModal(null)}>
              <form className="admin-modal" onClick={e => e.stopPropagation()} onSubmit={saveEntity}>
                <button type="button" className="modal-close" onClick={() => setModal(null)} aria-label="Close">
                  <Icon name="close" />
                </button>
                <span className="eyebrow">STORE CONTENT</span>
                <h2>{modal.id ? "Edit" : "Add"} {tab.slice(0, -1)}</h2>
                {(FORM_FIELDS[tab] || []).map(([key, label, type]) => (
                  <label key={key}>
                    {label}
                    <input
                      name={key}
                      type={type}
                      defaultValue={modal.row[key] ?? ""}
                      required={["name", "title", "category", "price", "image"].includes(key)}
                    />
                  </label>
                ))}
                <label>Status
                  <select name="status" defaultValue={modal.row.status || "Active"}>
                    <option>Active</option>
                    <option>Disabled</option>
                  </select>
                </label>
                <button className="button button-blue">Save changes</button>
              </form>
            </div>
          )}

          {details && (
            <div className="modal-backdrop" onClick={() => setDetails(null)}>
              <section className="admin-modal detail-modal" onClick={e => e.stopPropagation()}>
                <button className="modal-close" onClick={() => setDetails(null)} aria-label="Close">
                  <Icon name="close" />
                </button>
                <span className="eyebrow">{tab.toUpperCase()} DETAILS</span>
                <h2>{details.name || details.title || details._id?.slice(-10) || "Record details"}</h2>
                <dl>
                  {Object.entries(details)
                    .filter(([key, value]) => !key.startsWith("__") && typeof value !== "function")
                    .map(([key, value]) => (
                      <div key={key}>
                        <dt>{key.replace(/([A-Z])/g, " $1")}</dt>
                        <dd>{typeof value === "object" && value !== null ? JSON.stringify(value) : String(value ?? "—")}</dd>
                      </div>
                    ))}
                </dl>
              </section>
            </div>
          )}
        </main>
      </div>
    </>
  );
}

function SalesChart({ data }) {
  const points = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setUTCHours(0, 0, 0, 0);
    date.setUTCDate(date.getUTCDate() - (6 - index));
    const key = date.toISOString().slice(0, 10);
    const row = data.find(item => item.date === key);
    return {
      date: key,
      label: date.toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" }),
      revenue: Number(row?.revenue || 0),
      orders: Number(row?.orders || 0),
      x: 70 + index * 103,
    };
  });
  const totalRevenue = points.reduce((total, point) => total + point.revenue, 0);
  const totalOrders = points.reduce((total, point) => total + point.orders, 0);
  const maxRevenue = Math.max(...points.map(point => point.revenue), 1);
  const coordinates = points.map(point => ({
    ...point,
    y: 205 - (point.revenue / maxRevenue) * 148,
  }));
  const line = coordinates.map(point => `${point.x},${point.y}`).join(" ");
  const area = `M ${coordinates[0].x} 205 L ${line.replace(/,/g, " ")} L ${coordinates[coordinates.length - 1].x} 205 Z`;
  const compactMoney = value => new Intl.NumberFormat("en-IN", {
    notation: "compact",
    maximumFractionDigits: 0,
  }).format(value);

  return (
    <div className="sales-chart">
      <div className="sales-chart-heading">
        <div>
          <span className="eyebrow">SALES PERFORMANCE</span>
          <h2>Revenue overview</h2>
        </div>
        <span className="chart-period">Last 7 days</span>
      </div>
      <div className="sales-chart-summary">
        <strong>{money(totalRevenue)}</strong>
        <span>{totalOrders} orders this week</span>
      </div>
      <div className="sales-chart-plot">
        <svg viewBox="0 0 760 250" role="img" aria-label="Revenue over the last seven days">
          <defs>
            <linearGradient id="sales-area-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--admin-accent)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="var(--admin-accent)" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          {[57, 106, 155, 205].map((y, index) => (
            <g key={y}>
              <line x1="55" y1={y} x2="720" y2={y} className="chart-grid-line" />
              <text x="0" y={y + 4} className="chart-axis-label">
                {compactMoney(maxRevenue * (3 - index) / 3)}
              </text>
            </g>
          ))}
          <path d={area} fill="url(#sales-area-fill)" />
          <polyline points={line} className="chart-line" />
          {coordinates.map(point => (
            <g key={point.date}>
              <circle cx={point.x} cy={point.y} r="5" className="chart-point">
                <title>{`${point.date}: ${money(point.revenue)} · ${point.orders} orders`}</title>
              </circle>
              <text x={point.x} y="238" textAnchor="middle" className="chart-day-label">{point.label}</text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

function AdminSettings({ request, toast }) {
  const [settings, setSettings] = useState({});
  useEffect(() => {
    request("/settings").then(x => setSettings(x || {})).catch(e => toast(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <form
      className="admin-panel settings-form"
      onSubmit={async e => {
        e.preventDefault();
        try {
          await request("/settings", { method: "PUT", body: JSON.stringify(settings) });
          toast("Settings saved");
        } catch (e) { toast(e.message); }
      }}
    >
      <h2>Store settings</h2>
      {Object.entries(settings)
        .filter(([k, v]) => typeof v !== "object" && k !== "_id")
        .map(([k, v]) => (
          <label key={k}>
            {k.replace(/([A-Z])/g, " $1")}
            <input value={v ?? ""} onChange={e => setSettings(s => ({ ...s, [k]: e.target.value }))} />
          </label>
        ))}
      <button className="button button-blue">Save settings</button>
    </form>
  );
}
