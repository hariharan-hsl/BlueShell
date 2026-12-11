/* ── BlueShell API client ── */
import { LS } from "./lib";

export const API = ["localhost", "127.0.0.1"].includes(location.hostname)
  ? "http://localhost:5000/api"
  : `${location.origin}/api`;

/** Perform a JSON request against the BlueShell API. Throws on non-2xx. */
export async function request(path, options = {}) {
  const token = options.auth === false ? null : localStorage.getItem(LS.token);
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.message || "Something went wrong. Please try again.");
  return json?.data ?? json;
}

/** Fetch a product listing — normalises the many shapes the API can return. */
export async function productsFrom(path = "/products/all") {
  const data = await request(path);
  return Array.isArray(data) ? data : data.products || [];
}
