// Product
// - id
// - name
// - handle
// - categoryId → Category
// - brandId → Brand
// - reviewID → Review
// - variants: [ProductVariant]

const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  handle: { type: String },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },
  brandId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Brand",
    required: true,
  },
  reviewID: { type: mongoose.Schema.Types.ObejctId, ref: "Review" },
  variants: [{ type: mongoose.Schema.Types.ObjectId, ref: "ProductVarient" }],
});

module.exports = mongoose.model("Product", ProductSchema);
