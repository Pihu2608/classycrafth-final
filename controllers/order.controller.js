const Order = require("../models/Order");
const Cart = require("../models/Cart");

/* =========================
   📦 PLACE ORDER (USER)
========================= */
exports.placeOrder = async (req, res) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty"
      });
    }

    const order = new Order({
      user: req.user.id,
      items: cart.items,
      totalItems: cart.totalItems,
      totalPrice: cart.totalPrice,
      shippingAddress,
      paymentMethod: paymentMethod || "cod",
      paymentStatus: "pending",
      status: "pending"
    });

    await order.save();

    cart.items = [];
    cart.totalItems = 0;
    cart.totalPrice = 0;
    await cart.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order
    });
  } catch (err) {
    console.error("PLACE ORDER ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to place order",
      error: err.message
    });
  }
};

/* =========================
   📜 MY ORDERS (USER)
========================= */
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (err) {
    console.error("GET ORDERS ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
      error: err.message
    });
  }
};

/* =========================
   🔍 SINGLE ORDER (USER)
========================= */
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    res.json({
      success: true,
      order
    });
  } catch (err) {
    console.error("GET ORDER ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch order",
      error: err.message
    });
  }
};

/* ======================================================
              🛡️ ADMIN ORDER CONTROLLERS
====================================================== */

/* =========================
   📦 ALL ORDERS (ADMIN)
========================= */
exports.getAllOrdersAdmin = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (err) {
    console.error("ADMIN GET ORDERS ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch all orders",
      error: err.message
    });
  }
};

/* =========================
   🔍 SINGLE ORDER (ADMIN)
========================= */
exports.getSingleOrderAdmin = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    res.json({
      success: true,
      order
    });
  } catch (err) {
    console.error("ADMIN GET ORDER ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch order",
      error: err.message
    });
  }
};

/* =========================
   🔄 UPDATE STATUS (ADMIN)
========================= */
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowed = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

    if (!allowed.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value"
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    order.status = status;
    await order.save();

    res.json({
      success: true,
      message: "Order status updated",
      order
    });
  } catch (err) {
    console.error("ADMIN UPDATE STATUS ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to update order status",
      error: err.message
    });
  }
};
