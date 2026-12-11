/* Distinct brands per category — to design the brand rail chips */
require("dotenv").config();
const mongoose = require("mongoose");
const config = require("./config/env");
const Product = require("./models/Product");

(async () => {
  await mongoose.connect(config.mongoUri);
  const rows = await Product.aggregate([
    { $group: { _id: { cat: "$category", brand: "$brand" }, n: { $sum: 1 } } },
    { $sort: { "_id.cat": 1, "_id.brand": 1 } },
  ]);
  const byCat = {};
  for (const r of rows) {
    (byCat[r._id.cat] ||= []).push(`${r._id.brand} (${r.n})`);
  }
  for (const [c, b] of Object.entries(byCat)) console.log(`${c}: ${b.join(", ")}`);
  process.exit(0);
})();
