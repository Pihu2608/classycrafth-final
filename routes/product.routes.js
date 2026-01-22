const express = require("express");
const router = express.Router();

const productController = require("../controllers/product.controller");
const auth = require("../middlewares/authMiddleware");
const allowRoles = require("../middlewares/roleMiddleware");
const upload = require("../middlewares/uploadMiddleware");

/* =========================
   📦 PRODUCT ROUTES
========================= */

// ✅ CREATE PRODUCT (ADMIN ONLY + IMAGES)
router.post(
  "/",
  auth,
  allowRoles("admin"),
  upload.array("images", 5),
  productController.createProduct
);

// ✅ UPDATE PRODUCT (ADMIN ONLY)
router.put(
  "/:id",
  auth,
  allowRoles("admin"),
  upload.array("images", 5),
  productController.updateProduct
);

// ✅ DELETE PRODUCT (ADMIN ONLY)
router.delete(
  "/:id",
  auth,
  allowRoles("admin"),
  productController.deleteProduct
);

// ✅ GET ALL PRODUCTS
router.get("/", productController.getProducts);

// ✅ GET SINGLE PRODUCT
router.get("/:id", productController.getProductById);

module.exports = router;
