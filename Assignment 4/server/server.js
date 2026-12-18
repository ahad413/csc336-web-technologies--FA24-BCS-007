// ===== server.js =====
// Starts the Express server. Run it with: npm start

const express = require("express");
const path = require("path");

const { logRequest } = require("./middleware");
const productRoutes = require("./routes/products");
const authRoutes = require("./routes/auth");
const orderRoutes = require("./routes/orders");

const app = express();
const PORT = 3000;

// Middleware that runs for every request, in this order:
app.use(logRequest);   // my own logger: prints each request
app.use(express.json()); // reads a JSON request body into req.body

// The API routes.
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

// Any other /api address does not exist: answer 404 in JSON.
app.use("/api", (req, res) => {
  res.status(404).json({ error: "API route not found." });
});

// Serve the frontend files (HTML, CSS, JS), so the site and the API share one address.
app.use(express.static(path.join(__dirname, "..", "frontend")));

app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
