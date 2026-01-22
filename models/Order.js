const mongoose = require("mongoose");

/* ============================
   📦 ORDER ITEM SCHEMA
============================ */
const orderItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },

    // 🔹 Snapshot (safety)
    name: {
      type: String,
      required: true
    },
    image: {
      type: String
    },
    price: {
      type: Number,
      required: true
    },

    quantity: {
      type: Number,
      required: true,
      min: 1
    },

    total: {
      type: Number,
      required: true
    }
  },
  { _id: false }
);

/* ============================
   📦 ORDER SCHEMA
============================ */
const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    items: [orderItemSchema],

    totalItems: {
      type: Number,
      required: true
    },

    totalPrice: {
      type: Number,
      required: true
    },

    status: {
      type: String,
      enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"],
      default: "pending"
    },

    shippingAddress: {
      name: String,
      phone: String,
      addressLine: String,
      city: String,
      state: String,
      pincode: String
    },

    paymentMethod: {
      type: String,
      default: "cod"
    },

    paymentStatus: {
      type: String,
      default: "pending"
    }
  },
  { timestamps: true }
);

/* ============================
   📦 EXPORT
============================ */
module.exports = mongoose.model("Order", orderSchema);
