const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/auth.routes");
const productRoutes = require("./routes/product.routes");
const categoryRoutes = require("./routes/category.routes");
const cartRoutes = require("./routes/cart.routes");
const orderRoutes = require("./routes/order.routes");

const app = express();

/* =========================
   🌐 BASIC MIDDLEWARES
========================= */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* =========================
   📁 STATIC UPLOADS
========================= */
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* =========================
   🔗 ROUTES
========================= */
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

/* =========================
   🏠 BASE TEST
========================= */
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 ClassyCrafth backend is running"
  });
});

module.exports = app;
