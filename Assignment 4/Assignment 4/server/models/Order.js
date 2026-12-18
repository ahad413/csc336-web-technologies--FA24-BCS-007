const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
  productId: { type: Number, ref: "Product", required: true },
  quantity: { type: Number, required: true, min: 1, max: 10 },
  price: { type: Number, required: true, min: 0 }
}, { _id: false });

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  customerName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, required: true, trim: true },
  address: { type: String, required: true, trim: true },
  items: { type: [orderItemSchema], required: true, validate: [(items) => items.length > 0, "Order must include an item."] },
  total: { type: Number, required: true, min: 0 }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
