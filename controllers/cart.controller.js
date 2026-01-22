const Cart = require("../models/Cart");
const Product = require("../models/Product");

/* =========================
   🛒 GET MY CART
   GET /api/cart/my
========================= */
exports.getMyCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate(
      "items.product",
      "title price images"
    );

    if (!cart) {
      return res.json({
        success: true,
        cart: {
          user: req.user.id,
          items: [],
          totalItems: 0,
          totalPrice: 0
        }
      });
    }

    res.json({
      success: true,
      cart
    });
  } catch (err) {
    console.error("GET CART ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch cart",
      error: err.message
    });
  }
};

/* =========================
   ➕ ADD TO CART
   POST /api/cart/add
========================= */
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "productId is required"
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({
        user: req.user.id,
        items: []
      });
    }

    const index = cart.items.findIndex(
      (i) => i.product.toString() === productId
    );

    if (index > -1) {
      cart.items[index].quantity += Number(quantity);
    } else {
      cart.items.push({
        product: product._id,
        name: product.title,                 // ✅ FIXED (title → name)
        image: product.images?.[0] || "",
        price: product.price,
        quantity: Number(quantity),
        total: product.price * Number(quantity)
      });
    }

    await cart.save();

    res.json({
      success: true,
      message: "Added to cart",
      cart
    });
  } catch (err) {
    console.error("ADD TO CART ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to add to cart",
      error: err.message
    });
  }
};

/* =========================
   🔄 UPDATE CART ITEM
   PUT /api/cart/update
========================= */
exports.updateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || quantity == null) {
      return res.status(400).json({
        success: false,
        message: "productId and quantity required"
      });
    }

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found"
      });
    }

    const index = cart.items.findIndex(
      (i) => i.product.toString() === productId
    );

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: "Product not in cart"
      });
    }

    if (Number(quantity) <= 0) {
      cart.items.splice(index, 1);
    } else {
      cart.items[index].quantity = Number(quantity);
    }

    await cart.save();

    res.json({
      success: true,
      message: "Cart updated",
      cart
    });
  } catch (err) {
    console.error("UPDATE CART ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to update cart",
      error: err.message
    });
  }
};

/* =========================
   ❌ REMOVE ITEM
   DELETE /api/cart/remove/:productId
========================= */
exports.removeCartItem = async (req, res) => {
  try {
    const { productId } = req.params;

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found"
      });
    }

    cart.items = cart.items.filter(
      (i) => i.product.toString() !== productId
    );

    await cart.save();

    res.json({
      success: true,
      message: "Item removed",
      cart
    });
  } catch (err) {
    console.error("REMOVE ITEM ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to remove item",
      error: err.message
    });
  }
};
