/* Count every collection — run before & after seed-catalog to prove
   accounts/orders/carts/wishlists are untouched. */
require("dotenv").config();
const mongoose = require("mongoose");
const config = require("./config/env");

(async () => {
  await mongoose.connect(config.mongoUri);
  const cols = await mongoose.connection.db.listCollections().toArray();
  const out = {};
  for (const c of cols) out[c.name] = await mongoose.connection.db.collection(c.name).countDocuments();
  console.log(JSON.stringify(out, null, 2));
  process.exit(0);
})();
