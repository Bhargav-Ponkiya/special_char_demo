const mongoose = require("mongoose");

const ProductVarientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  options: [
    { type: mongoose.Schema.Types.ObjectId, ref: "ProductVarientOption" },
  ],
});

module.exports = mongoose.model("ProductVarient", ProductVarientSchema);
