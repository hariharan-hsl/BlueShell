/* ══════════════════════════════════════════════════════════
   CATALOG-ONLY SEED (safe to run repeatedly)
   Adds/updates the existing/new categories and all catalog expansion products.
   Accounts, orders, carts, wishlists, payments and settings
   are NEVER touched — unlike seed.js (full reset).
   Usage: node seed-catalog.js
   ══════════════════════════════════════════════════════════ */
require("dotenv").config();
const mongoose  = require("mongoose");
const connectDB = require("./config/db");
const Product   = require("./models/Product");
const Category  = require("./models/Category");
const { CATEGORIES, PRODUCTS } = require("./catalog-expansion");
const { PRODUCTS: PRODUCTS_V2 } = require("./catalog-expansion-v2");

const run = async () => {
  await connectDB();
  try {
    /* ── Categories: insert if missing, leave existing untouched ── */
    let catsInserted = 0, catsExisting = 0;
    for (const c of CATEGORIES) {
      const res = await Category.updateOne(
        { name: c.name },
        { $setOnInsert: {
            name:         c.name,
            image:        c.image,
            description:  `Shop the latest ${c.name.toLowerCase()} collection at BlueShell.`,
            displayOrder: c.displayOrder,
            status:       "Active",
        } },
        { upsert: true }
      );
      res.upsertedCount ? catsInserted++ : catsExisting++;
    }
    console.log(`Categories → ${catsInserted} inserted, ${catsExisting} already present`);

    /* ── Products: upsert by name (idempotent) ── */
    let inserted = 0, updated = 0;
    for (const p of [...PRODUCTS, ...PRODUCTS_V2]) {
      const res = await Product.updateOne({ name: p.name }, { $set: p }, { upsert: true });
      res.upsertedCount ? inserted++ : updated++;
    }
    console.log(`Products   → ${inserted} inserted, ${updated} updated`);

    const total   = await Product.countDocuments();
    const catTotal = await Category.countDocuments();
    console.log(`Catalog now holds ${total} products across ${catTotal} categories`);

    /* Sanity: nothing else should have changed */
    console.log("✅ Catalog update complete (accounts/orders/carts/wishlists untouched)");
    process.exit(0);
  } catch (err) {
    console.error("❌ Catalog seed error:", err.message);
    process.exit(1);
  }
};

run();
