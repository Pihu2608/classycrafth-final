const express = require("express");
const router = express.Router();

const cartController = require("../controllers/cart.controller");
const auth = require("../middlewares/authMiddleware");

/* =========================
   🛒 CART ROUTES (PROTECTED)
========================= */

router.get("/my", auth, cartController.getMyCart);

router.post("/add", auth, cartController.addToCart);

router.put("/update", auth, cartController.updateCartItem);

router.delete("/remove/:productId", auth, cartController.removeCartItem);

module.exports = router;
