const express = require("express");
const router = express.Router();

const categoryController = require("../controllers/category.controller");
const auth = require("../middlewares/authMiddleware");
const allowRoles = require("../middlewares/roleMiddleware");
const upload = require("../middlewares/uploadMiddleware");

/* =========================
   📂 CATEGORY ROUTES
========================= */

// ✅ CREATE CATEGORY (ADMIN ONLY + IMAGE)
router.post(
  "/",
  auth,
  allowRoles("admin"),
  upload.single("image"),
  categoryController.createCategory
);

// ✅ UPDATE CATEGORY (ADMIN ONLY + IMAGE)
router.put(
  "/:id",
  auth,
  allowRoles("admin"),
  upload.single("image"),
  categoryController.updateCategory
);

// ✅ DELETE CATEGORY (ADMIN ONLY)
router.delete(
  "/:id",
  auth,
  allowRoles("admin"),
  categoryController.deleteCategory
);

// ✅ GET ALL CATEGORIES
router.get("/", categoryController.getCategories);

// ✅ GET SINGLE CATEGORY
router.get("/:id", categoryController.getCategoryById);

// ✅ GET PRODUCTS BY CATEGORY
router.get("/:id/products", categoryController.getProductsByCategory);

module.exports = router;
