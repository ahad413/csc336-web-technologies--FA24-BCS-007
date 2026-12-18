// ===== setup-db.js =====
// Run once with: npm run setup
// 1) creates the tables (from schema.sql)  2) puts the 8 products in the products table.

const fs = require("fs");
const path = require("path");
const pool = require("./db");

// The same 8 products that were in products.json in Assignment 3.
const products = [
  {
    name: "Mega T+ Inverter 10 CO",
    price: 78999,
    image: "https://www.dawlance.com.pk/media/resize/F01000049100_MDM2_LOW_1.png/1000Wx1000H/image.webp",
    description: "An inverter split AC with 4D airflow, 6-in-1 health filters and a self-cleaning feature. It cools fast and saves electricity."
  },
  {
    name: "Chrome Inverter 20 (Copper Stamp)",
    price: 114200,
    image: "https://www.dawlance.com.pk/media/resize/F01000028200_MDM2_LOW_1.png/1000Wx1000H/image.webp",
    description: "An inverter air conditioner from the Dawlance Chrome series."
  },
  {
    name: "SIGN NEW OUTLOOK CF-91998 Freezer",
    price: 110000,
    image: "https://www.dawlance.com.pk/media/resize/F11021023430_MDM2_LOW_1.png/530Wx530H/image.webp",
    description: "A chest freezer for storing frozen food."
  },
  {
    name: "DSS-9055 INV INOX Refrigerator",
    price: 245924,
    image: "https://www.dawlance.com.pk/media/resize/F01000000284_MDM2_LOW_1.png/2000Wx2000H/image.webp",
    description: "An inverter refrigerator for keeping food fresh."
  },
  {
    name: "DWT 255 C Top Load Washing Machine",
    price: 50552,
    image: "https://www.dawlance.com.pk/media/resize/F01000000149_MDM2_LOW_1.png/2000Wx2000H/image.webp",
    description: "A top load washing machine for everyday laundry."
  },
  {
    name: "MWO DW-115-CHZP Microwave Oven",
    price: 37999,
    image: "https://www.dawlance.com.pk/media/resize/F11061012200_MDM2_LOW_1.png/2000Wx2000H/image.webp",
    description: "A microwave oven for heating and cooking food."
  },
  {
    name: "Canvas Series Android TV 43 inch",
    price: 88500,
    image: "https://www.dawlance.com.pk/media/resize/F01000020300_LO1_20240415_143341.png/2000Wx2000H/image.webp",
    description: "A 43 inch Android TV from the Canvas series."
  },
  {
    name: "DWF 7120 W INV Front Load Washing Machine",
    price: 130423,
    image: "https://www.dawlance.com.pk/media/resize/F01000000222_7106191100_LO1_20190911_095452.png/2000Wx2000H/image.webp",
    description: "An inverter front load washing machine."
  }
];

async function setup() {
  try {
    // Create the tables by running the SQL in schema.sql.
    const schemaSql = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
    await pool.query(schemaSql);
    console.log("Tables are ready.");

    // Add the products only if the products table is still empty.
    const result = await pool.query("SELECT COUNT(*) FROM products");
    const productCount = Number(result.rows[0].count);

    if (productCount === 0) {
      for (const product of products) {
        await pool.query(
          "INSERT INTO products (name, price, image, description) VALUES ($1, $2, $3, $4)",
          [product.name, product.price, product.image, product.description]
        );
      }
      console.log("Added " + products.length + " products.");
    } else {
      console.log("Products already exist, nothing added.");
    }
  } catch (error) {
    console.log("Setup failed:", error.message);
  } finally {
    await pool.end();
  }
}

setup();
