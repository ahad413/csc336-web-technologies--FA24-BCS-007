// ===== routes/products.js =====
// GET /api/products      -> all products
// GET /api/products/:id  -> one product

const express = require("express");
const pool = require("../db");

const router = express.Router();

// List all products from the database.
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products ORDER BY id");
    res.status(200).json(result.rows);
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
    const result = await pool.query("SELECT * FROM products WHERE id = $1", [productId]);

    // No row found: the product does not exist.
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Product not found." });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server error." });
  }
});

module.exports = router;
