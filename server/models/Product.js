const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    ram: { type: String, required: true },
    storage: { type: String, required: true },
    processor: { type: String, required: true },
    battery: { type: String, required: true },
    camera: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    rating: { type: Number, default: 4 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
