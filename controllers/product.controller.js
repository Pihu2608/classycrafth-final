const Product = require("../models/Product");
const mongoose = require("mongoose");
const { formatImagePaths } = require("../services/image.service");

/* =========================
   ➕ CREATE PRODUCT (LOCKED)
========================= */
exports.createProduct = async (req, res) => {
  try {
    let {
      title,
      description,
      price,
      discountPrice,
      category,
      stock
    } = req.body;

    if (!title || !price || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, price and category are required"
      });
    }

    if (!mongoose.Types.ObjectId.isValid(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category id"
      });
    }

    price = Number(price);
    discountPrice = discountPrice ? Number(discountPrice) : 0;
    stock = stock ? Number(stock) : 0;

    if (isNaN(price) || isNaN(discountPrice) || isNaN(stock)) {
      return res.status(400).json({
        success: false,
        message: "Price, discountPrice and stock must be numbers"
      });
    }

    const images = req.files && req.files.length
      ? formatImagePaths(req.files)
      : [];

    const product = await Product.create({
      title: title.trim(),
      description: description?.trim() || "",
      price,
      discountPrice,
      images,
      category,
      stock,
      createdBy: req.user?.id || null
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product
    });

  } catch (err) {
    console.error("CREATE PRODUCT ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message || "Failed to create product"
    });
  }
};


/* =========================
   📦 GET ALL PRODUCTS
========================= */
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("category", "name")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      products
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch products"
    });
  }
};


/* =========================
   📦 GET SINGLE PRODUCT
========================= */
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("category", "name");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.json({
      success: true,
      product
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch product"
    });
  }
};


/* =========================
   ✏️ UPDATE PRODUCT
========================= */
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    if (req.body.title) product.title = req.body.title.trim();
    if (req.body.description) product.description = req.body.description.trim();
    if (req.body.price) product.price = Number(req.body.price);
    if (req.body.discountPrice) product.discountPrice = Number(req.body.discountPrice);
    if (req.body.stock) product.stock = Number(req.body.stock);
    if (req.body.category) product.category = req.body.category;

    if (req.files && req.files.length) {
      product.images = formatImagePaths(req.files);
    }

    await product.save();

    res.json({
      success: true,
      message: "Product updated successfully",
      product
    });

  } catch (err) {
    console.error("UPDATE PRODUCT ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to update product"
    });
  }
};


/* =========================
   🗑️ DELETE PRODUCT (ADMIN)
========================= */
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    await product.deleteOne();

    res.json({
      success: true,
      message: "Product deleted successfully"
    });

  } catch (err) {
    console.error("DELETE PRODUCT ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to delete product"
    });
  }
};
