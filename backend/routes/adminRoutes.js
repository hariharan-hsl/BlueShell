const express  = require("express");
const Product  = require("../models/Product");
const Order    = require("../models/Order");
const User     = require("../models/User");
const Cart     = require("../models/Cart");
const Wishlist = require("../models/Wishlist");

const router = express.Router();

/*GET /api/admin/stats — dashboard overview numbers*/
router.get("/stats", async (req, res) => {
  try {
    const [totalProducts, totalOrders, totalCustomers] = await Promise.all([
      Product.countDocuments(),
      Order.countDocuments(),
      User.countDocuments({ role: "user" }),
    ]);

    const orders = await Order.find();

    const totalRevenue = orders
      .filter((o) => o.status !== "Cancelled")
      .reduce((s, o) => s + o.totalPrice, 0);

    const pendingOrders   = orders.filter((o) => ["Pending", "Confirmed", "Processing"].includes(o.status)).length;
    const completedOrders = orders.filter((o) => o.status === "Delivered").length;

    const wishlists = await Wishlist.find();
    const wishlistItems = wishlists.reduce((s, w) => s + w.products.length, 0);

    const carts = await Cart.find();
    const cartItems = carts.reduce(
      (s, c) => s + c.items.reduce((si, i) => si + i.quantity, 0),
      0
    );

    /* Recent activity for the dashboard */
    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("user", "name email");

    const lowStock = await Product.countDocuments({ stock: { $lte: 10 }, status: "Active" });

    const trendStart = new Date();
    trendStart.setUTCHours(0, 0, 0, 0);
    trendStart.setUTCDate(trendStart.getUTCDate() - 6);
    const trendByDate = new Map();
    orders.forEach(order => {
      if (order.status === "Cancelled" || order.createdAt < trendStart) return;
      const key = order.createdAt.toISOString().slice(0, 10);
      const row = trendByDate.get(key) || { revenue: 0, orders: 0 };
      row.revenue += order.totalPrice;
      row.orders += 1;
      trendByDate.set(key, row);
    });
    const revenueTrend = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(trendStart);
      date.setUTCDate(date.getUTCDate() + index);
      const key = date.toISOString().slice(0, 10);
      const row = trendByDate.get(key) || {};
      return { date: key, revenue: Math.round(row?.revenue || 0), orders: row?.orders || 0 };
    });

    res.json({
      success: true,
      message: "Stats loaded",
      data: {
        stats: {
          totalProducts,
          totalOrders,
          totalCustomers,
          totalRevenue:   Math.round(totalRevenue),
          pendingOrders,
          completedOrders,
          wishlistItems,
          cartItems,
          cancelledOrders: orders.filter((o) => o.status === "Cancelled").length,
          shippedOrders:   orders.filter((o) => ["Shipped", "Out for Delivery"].includes(o.status)).length,
          lowStockProducts: lowStock,
        },
        recentOrders,
        revenueTrend,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
