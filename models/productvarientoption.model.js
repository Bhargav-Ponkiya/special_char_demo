const mongoose = require("mongoose");

const ProductVarientOptionsSchema = new mongoose.Schema({
  name: { type: String, required: true },
  value: { type: Number, required: true, min: 0 },
});

module.exports = mongoose.model(
  "ProductVarientOption",
  ProductVarientOptionsSchema
);
