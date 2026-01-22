const mongoose = require("mongoose");

/* ============================
   🛒 CART ITEM SCHEMA
============================ */
const cartItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },

    // 🔹 Product snapshot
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
      min: 1,
      default: 1
    },

    total: {
      type: Number,
      required: true
    }
  },
  { _id: false }
);

/* ============================
   🛒 CART SCHEMA
============================ */
const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    items: [cartItemSchema],

    totalItems: {
      type: Number,
      default: 0
    },

    totalPrice: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

/* ============================
   🔁 AUTO CALCULATION (FIXED)
============================ */
cartSchema.pre("save", function () {
  let totalItems = 0;
  let totalPrice = 0;

  this.items.forEach((item) => {
    item.total = item.price * item.quantity;
    totalItems += item.quantity;
    totalPrice += item.total;
  });

  this.totalItems = totalItems;
  this.totalPrice = totalPrice;
});

/* ============================
   📦 EXPORT
============================ */
module.exports = mongoose.model("Cart", cartSchema);
