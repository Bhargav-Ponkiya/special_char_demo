const mongoose = require("mongoose");

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  productId: { type: mongoose.Schema.Types.ObejctId, ref: "Product" },
});

module.exports = mongoose.model("Category", CategorySchema);
