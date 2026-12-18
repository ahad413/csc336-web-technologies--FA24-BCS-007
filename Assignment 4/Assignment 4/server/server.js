// ===== server.js =====
// Starts the Express server. Run it with: npm start

const express = require("express");
const path = require("path");

const { logRequest } = require("./middleware");
const { connectDatabase } = require("./db");
const productRoutes = require("./routes/products");
const authRoutes = require("./routes/auth");
const orderRoutes = require("./routes/orders");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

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

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ error: "Request body must contain valid JSON." });
  }
  console.error(error);
  res.status(500).json({ error: "Server error." });
});

async function startServer() {
  await connectDatabase();
  const server = app.listen(PORT, () => {
    console.log("Server running at http://localhost:" + PORT);
  });
  server.on("error", (error) => {
    console.error("HTTP server failed to start:", error.message);
    process.exitCode = 1;
  });
}

startServer().catch((error) => {
  console.error("MongoDB connection failed:", error.message);
  process.exitCode = 1;
});

module.exports = app;
