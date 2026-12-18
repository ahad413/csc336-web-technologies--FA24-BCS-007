// ===== routes/products.js =====
// GET /api/products      -> all products
// GET /api/products/:id  -> one product

const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

// List all products from the database.
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ _id: 1 }).lean();
    res.status(200).json(products.map(({ _id, ...product }) => ({ id: _id, ...product })));
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server error." });
  }
});

// Get one product by its id (the :id part of the address).
router.get("/:id", async (req, res) => {
  const productId = Number(req.params.id);

  // The id must be a whole number, otherwise it is a bad request.
  if (!Number.isInteger(productId)) {
    return res.status(400).json({ error: "Product id must be a number." });
  }

  try {
    const product = await Product.findById(productId).lean();

    // No row found: the product does not exist.
    if (!product) {
      return res.status(404).json({ error: "Product not found." });
    }

    const { _id, ...details } = product;
    res.status(200).json({ id: _id, ...details });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server error." });
  }
});

module.exports = router;
