const mongoose = require("mongoose");
const Product = require("./models/Product");
const User = require("./models/User");
const Order = require("./models/Order");

const products = [
  {
    _id: 1,
    name: "Mega T+ Inverter 10 CO",
    price: 78999,
    image:
      "https://www.dawlance.com.pk/media/resize/F01000049100_MDM2_LOW_1.png/1000Wx1000H/image.webp",
    description:
      "An inverter split AC with 4D airflow, 6-in-1 health filters and a self-cleaning feature. It cools fast and saves electricity.",
  },
  {
    _id: 2,
    name: "Chrome Inverter 20 (Copper Stamp)",
    price: 114200,
    image:
      "https://www.dawlance.com.pk/media/resize/F01000028200_MDM2_LOW_1.png/1000Wx1000H/image.webp",
    description: "An inverter air conditioner from the Dawlance Chrome series.",
  },
  {
    _id: 3,
    name: "SIGN NEW OUTLOOK CF-91998 Freezer",
    price: 110000,
    image:
      "https://www.dawlance.com.pk/media/resize/F11021023430_MDM2_LOW_1.png/530Wx530H/image.webp",
    description: "A chest freezer for storing frozen food.",
  },
  {
    _id: 4,
    name: "DSS-9055 INV INOX Refrigerator",
    price: 245924,
    image:
      "https://www.dawlance.com.pk/media/resize/F01000000284_MDM2_LOW_1.png/2000Wx2000H/image.webp",
    description: "An inverter refrigerator for keeping food fresh.",
  },
  {
    _id: 5,
    name: "DWT 255 C Top Load Washing Machine",
    price: 50552,
    image:
      "https://www.dawlance.com.pk/media/resize/F01000000149_MDM2_LOW_1.png/2000Wx2000H/image.webp",
    description: "A top load washing machine for everyday laundry.",
  },
  {
    _id: 6,
    name: "MWO DW-115-CHZP Microwave Oven",
    price: 37999,
    image:
      "https://www.dawlance.com.pk/media/resize/F11061012200_MDM2_LOW_1.png/2000Wx2000H/image.webp",
    description: "A microwave oven for heating and cooking food.",
  },
  {
    _id: 7,
    name: "Canvas Series Android TV 43 inch",
    price: 88500,
    image:
      "https://www.dawlance.com.pk/media/resize/F01000020300_LO1_20240415_143341.png/2000Wx2000H/image.webp",
    description: "A 43 inch Android TV from the Canvas series.",
  },
  {
    _id: 8,
    name: "DWF 7120 W INV Front Load Washing Machine",
    price: 130423,
    image:
      "https://www.dawlance.com.pk/media/resize/F01000000222_7106191100_LO1_20190911_095452.png/2000Wx2000H/image.webp",
    description: "An inverter front load washing machine.",
  },
];

async function connectDatabase() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/dawlance";
  await mongoose.connect(uri);
  await Promise.all([User.init(), Product.init(), Order.init()]);

  await Product.bulkWrite(
    products.map((product) => ({
      updateOne: {
        filter: { _id: product._id },
        update: { $setOnInsert: product },
        upsert: true,
      },
    })),
  );
}

module.exports = { connectDatabase };
