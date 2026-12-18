// ===== routes/orders.js =====
// POST /api/orders -> place an order. Only for logged-in users (requireLogin middleware).

const express = require("express");
const pool = require("../db");
const { requireLogin } = require("../middleware");

const router = express.Router();

// Regular expressions for the delivery details.
const namePattern = /^[A-Za-z ]{3,}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^03[0-9]{9}$/;

// requireLogin runs first. If the token is missing or bad, it answers 401 and this function never runs.
router.post("/", requireLogin, async (req, res) => {
  const { customerName, email, phone, address, items } = req.body;

  // ----- Check the delivery details -----
  if (!namePattern.test(String(customerName || "").trim())) {
    return res.status(400).json({ error: "Enter a valid name." });
  }
  if (!emailPattern.test(String(email || "").trim())) {
    return res.status(400).json({ error: "Enter a valid email." });
  }
  if (!phonePattern.test(String(phone || "").trim())) {
    return res.status(400).json({ error: "Enter an 11-digit phone number starting with 03." });
  }
  if (String(address || "").trim().length < 10) {
    return res.status(400).json({ error: "Enter your full address (at least 10 characters)." });
  }

  // ----- Check the cart items: [{ productId: 1, quantity: 2 }, ...] -----
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "The cart is empty." });
  }
  for (const item of items) {
    const quantityIsFine = Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 10;
    if (!Number.isInteger(item.productId) || !quantityIsFine) {
      return res.status(400).json({ error: "Each item needs a product id and a quantity from 1 to 10." });
    }
  }

  try {
    // ----- Look up every product in the database. The price comes from the database,
    // not from the browser, because the browser could send a fake price. -----
    const orderLines = [];
    let total = 0;

    for (const item of items) {
      const result = await pool.query("SELECT id, price FROM products WHERE id = $1", [item.productId]);

      if (result.rows.length === 0) {
        return res.status(404).json({ error: "Product " + item.productId + " does not exist." });
      }

      const product = result.rows[0];
      orderLines.push({ productId: product.id, quantity: item.quantity, price: product.price });
      total = total + product.price * item.quantity;
    }

    // ----- Save the order. req.user.id comes from the token, so the order belongs to the logged-in user. -----
    const orderResult = await pool.query(
      `INSERT INTO orders (user_id, customer_name, email, phone, address, total)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
      [req.user.id, String(customerName).trim(), String(email).trim(), String(phone).trim(), String(address).trim(), total]
    );
    const orderId = orderResult.rows[0].id;

    // ----- Save each product of the order. -----
    for (const line of orderLines) {
      await pool.query(
        "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)",
        [orderId, line.productId, line.quantity, line.price]
      );
    }

    res.status(201).json({ message: "Order placed.", orderId: orderId, total: total });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server error." });
  }
});

module.exports = router;
