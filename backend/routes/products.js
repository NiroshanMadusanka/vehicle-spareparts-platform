const express = require("express");
const Product = require("../models/Product");
const auth = require("../middleware/auth");

const router = express.Router();

// Get all products or search products by query parameters
router.get("/", async (req, res) => {
  try {
    const { keyword, category, priceRange, vehicleModel } = req.query;
    let filter = {};

    if (keyword) {
      filter.$or = [
        { name: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
      ];
    }

    if (category) {
      filter.category = category;
    }

    if (priceRange) {
      const [min, max] = priceRange.split("-");
      if (max) {
        filter.price = { $gte: Number(min), $lte: Number(max) };
      } else if (min.endsWith("+")) {
        filter.price = { $gte: Number(min.slice(0, -1)) };
      } else {
        filter.price = { $gte: Number(min) };
      }
    }

    if (vehicleModel) {
      // Assuming vehicleModel is part of name or description
      filter.$or = filter.$or || [];
      filter.$or.push(
        { name: { $regex: vehicleModel, $options: "i" } },
        { description: { $regex: vehicleModel, $options: "i" } }
      );
    }

    const products = await Product.find(filter);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get product by ID
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create product (admin only)
router.post("/", auth, async (req, res) => {
  const product = new Product(req.body);
  try {
    const newProduct = await product.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update product
router.put("/:id", auth, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete product
router.delete("/:id", auth, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get recommendations for a product
router.get("/:id/recommendations", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const minPrice = product.price * 0.8;
    const maxPrice = product.price * 1.2;

    let recommendations = await Product.find({
      _id: { $ne: product._id },
      category: product.category,
      price: { $gte: minPrice, $lte: maxPrice },
    }).limit(5);

    // If not enough, add products with shared tags
    if (recommendations.length < 5 && product.tags && product.tags.length > 0) {
      const additional = await Product.find({
        _id: { $ne: product._id },
        tags: { $in: product.tags },
        _id: { $nin: recommendations.map((r) => r._id) },
      }).limit(5 - recommendations.length);
      recommendations = recommendations.concat(additional);
    }

    res.json(recommendations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
