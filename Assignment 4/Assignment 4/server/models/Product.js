const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  _id: { type: Number, required: true },
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  image: { type: String, required: true },
  description: { type: String, required: true }
}, { versionKey: false });

module.exports = mongoose.model("Product", productSchema);
