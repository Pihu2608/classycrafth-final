const Category = require("../models/Category");
const Product = require("../models/Product");

/* =========================
   ➕ CREATE CATEGORY (ADMIN)
========================= */
exports.createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Category name required"
      });
    }

    const exists = await Category.findOne({ name: name.trim() });
    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Category already exists"
      });
    }

    const category = await Category.create({
      name: name.trim(),
      image: req.file ? req.file.path : ""
    });

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      category
    });

  } catch (err) {
    console.error("CREATE CATEGORY ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message || "Failed to create category"
    });
  }
};


/* =========================
   📂 GET ALL CATEGORIES
========================= */
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true })
      .sort({ name: 1 });

    res.json({
      success: true,
      categories
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch categories"
    });
  }
};


/* =========================
   📁 GET SINGLE CATEGORY
========================= */
exports.getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    res.json({
      success: true,
      category
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch category"
    });
  }
};


/* =========================
   ✏️ UPDATE CATEGORY (ADMIN)
========================= */
exports.updateCategory = async (req, res) => {
  try {
    const { name, isActive } = req.body;

    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    if (name) category.name = name.trim();
    if (typeof isActive !== "undefined") category.isActive = isActive;

    if (req.file) {
      category.image = req.file.path;
    }

    await category.save();

    res.json({
      success: true,
      message: "Category updated successfully",
      category
    });

  } catch (err) {
    console.error("UPDATE CATEGORY ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message || "Failed to update category"
    });
  }
};


/* =========================
   🗑 DELETE CATEGORY (ADMIN)
========================= */
exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    await category.deleteOne();

    res.json({
      success: true,
      message: "Category deleted successfully"
    });

  } catch (err) {
    console.error("DELETE CATEGORY ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to delete category"
    });
  }
};


/* =========================
   📦 GET PRODUCTS BY CATEGORY
========================= */
exports.getProductsByCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    const products = await Product.find({
      category: category._id,
      isActive: true
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      category: {
        _id: category._id,
        name: category.name
      },
      products
    });

  } catch (err) {
    console.error("CATEGORY PRODUCTS ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch category products"
    });
  }
};
