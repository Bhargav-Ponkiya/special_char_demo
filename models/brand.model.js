const mongoose = require("mongoose");

const BrandSchema = new mongoose.Schema({
  name: { type: String, required: true },
  productId: { type: mongoose.Schema.Types.ObejctId, ref: "Product" },
});

module.exports = mongoose.model("Brand", BrandSchema);
