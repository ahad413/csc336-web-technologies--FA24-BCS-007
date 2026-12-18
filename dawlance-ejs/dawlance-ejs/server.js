const express = require("express");
const expressLayouts = require("express-ejs-layouts");

const app = express();
app.set("view engine", "ejs");
app.set("views", "./views");
app.use(expressLayouts);
app.set("layout", "layout"); // views/layout.ejs is the shared shell for every page
app.use(express.static("public")); // serves /style.css, /script.js and any other static file

// The product data now lives on the server (before, it was copied by hand into 8 cards)
const categories = [
  { id: "ac", label: "Air Conditioners" },
  { id: "fridge", label: "Refrigerators and Freezers" },
  { id: "washer", label: "Washing Machines" },
  { id: "other", label: "Other Appliances" },
];

const products = [
  {
    id: 1,
    name: "Mega T+ Inverter 10 CO",
    price: 78999,
    category: "ac",
    image: "https://www.dawlance.com.pk/media/resize/F01000049100_MDM2_LOW_1.png/1000Wx1000H/image.webp",
    description: [
      "The Mega T+ Inverter 10 CO is an inverter split air conditioner made for hot summers. Its inverter compressor changes speed instead of switching on and off again and again, so the room stays at a steady temperature and the electricity bill stays lower.",
      "4D Airflow moves the air left and right and also up and down, so the cool air reaches every corner of the room instead of one spot. This is useful in larger bedrooms and lounges where one fixed direction leaves some places warm.",
      "The Memory Resumption feature remembers the last settings of the AC. After a power cut, the AC starts again with the same mode and temperature, so you do not have to set it again with the remote every time the light comes back.",
      "Gen Mode lets you choose the current level the AC is allowed to draw. When you run the house on a generator or a small UPS, this helps you control the power use so the AC does not overload it.",
      "The 6-in-1 health filters help to keep the air in the room cleaner. Dust and small particles are caught by the filters, which is good for families with children or people who are sensitive to dust.",
      "Zone Follow uses a sensor in the remote control. The AC then cools by the real temperature around the person holding the remote and not only by the temperature near the indoor unit.",
      "Auto cleaning of the AC interior removes dust from the inside of the indoor unit by itself. This keeps the cooling strong for longer and reduces the number of times the unit needs to be cleaned by hand.",
      "The AC comes with a 12 years compressor warranty, 6 years warranty on functional parts and free installation. Installments are available, and you can get an additional 2.5% off if you pay by card.",
    ],
  },
  {
    id: 2,
    name: "Chrome Inverter 20 (Copper Stamp)",
    price: 114200,
    category: "ac",
    image: "https://www.dawlance.com.pk/media/resize/F01000028200_MDM2_LOW_1.png/1000Wx1000H/image.webp",
  },
  {
    id: 3,
    name: "SIGN NEW OUTLOOK CF-91998 Freezer",
    price: 110000,
    category: "fridge",
    image: "https://www.dawlance.com.pk/media/resize/F11021023430_MDM2_LOW_1.png/530Wx530H/image.webp",
  },
  {
    id: 4,
    name: "DSS-9055 INV INOX Refrigerator",
    price: 245924,
    category: "fridge",
    image: "https://www.dawlance.com.pk/media/resize/F01000000284_MDM2_LOW_1.png/2000Wx2000H/image.webp",
  },
  {
    id: 5,
    name: "DWT 255 C Top Load Washing Machine",
    price: 50552,
    category: "washer",
    image: "https://www.dawlance.com.pk/media/resize/F01000000149_MDM2_LOW_1.png/2000Wx2000H/image.webp",
  },
  {
    id: 6,
    name: "MWO DW-115-CHZP Microwave Oven",
    price: 37999,
    category: "other",
    image: "https://www.dawlance.com.pk/media/resize/F11061012200_MDM2_LOW_1.png/2000Wx2000H/image.webp",
  },
  {
    id: 7,
    name: "Canvas Series Android TV 43 inch",
    price: 88500,
    category: "other",
    image: "https://www.dawlance.com.pk/media/resize/F01000020300_LO1_20240415_143341.png/2000Wx2000H/image.webp",
  },
  {
    id: 8,
    name: "DWF 7120 W INV Front Load Washing Machine",
    price: 130423,
    category: "washer",
    image: "https://www.dawlance.com.pk/media/resize/F01000000222_7106191100_LO1_20190911_095452.png/2000Wx2000H/image.webp",
  },
];

// Home page: the product grid
app.get("/", (req, res) => {
  res.render("index", { title: "Dawlance - Home", page: "home", products, categories });
});

// Product page: one route for every product, e.g. /product/1
app.get("/product/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).render("404", { title: "Not found | Dawlance", page: "404" });
  }
  res.render("product", { title: `${product.name} | Dawlance`, page: "product", product });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`Dawlance app listening on http://localhost:${PORT}`);
});
