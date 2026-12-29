// ===== server.js =====
// A minimal Express server with exactly one API route: GET /api/products
// Run it with: npm start

const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// The hardcoded list of products (there is no database in this lab).
const products = [
  { id: 1, name: "Mega T+ Inverter 10 CO", price: 78999 },
  { id: 2, name: "Chrome Inverter 20 (Copper Stamp)", price: 114200 },
  { id: 3, name: "SIGN NEW OUTLOOK CF-91998 Freezer", price: 110000 },
  { id: 4, name: "DSS-9055 INV INOX Refrigerator", price: 245924 },
  { id: 5, name: "DWT 255 C Top Load Washing Machine", price: 50552 },
  { id: 6, name: "MWO DW-115-CHZP Microwave Oven", price: 37999 }
];

// The one API route. When the browser asks for /api/products,
// send the products array as JSON with the status code 200 (OK).
app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

// Serve the HTML page from the "public" folder, so the page and the API
// share one address (http://localhost:3000). This only hands out the file,
// it is not an API route.
app.use(express.static(path.join(__dirname, "public")));

// Start listening for requests.
app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
