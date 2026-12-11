import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const pageAliases = {
  "/index.html": "/",
  "/shop.html": "/shop",
  "/categories.html": "/categories",
  "/deals.html": "/deals",
  "/new-arrivals.html": "/new-arrivals",
  "/best-sellers.html": "/best-sellers",
  "/about.html": "/about",
  "/contact.html": "/contact",
  "/account.html": "/account",
  "/admin-dashboard.html": "/admin",
};

const legacyPageRedirects = {
  name: "legacy-page-redirects",
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const pathname = new URL(req.url, "http://localhost").pathname;
      if (!pageAliases[pathname]) return next();
      const query = req.url.slice(pathname.length);
      res.writeHead(302, { Location: `${pageAliases[pathname]}${query}` });
      res.end();
    });
  },
};

export default defineConfig({
  plugins: [legacyPageRedirects, react()],
  root: "frontend",
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
  server: { proxy: { "/api": "http://localhost:5000" } },
});
