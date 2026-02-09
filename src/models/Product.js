const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    category: { type: String, required: true, index: true },
    type: { type: String, required: true, enum: ["full_year", "crash"] },
    title: { type: String, required: true },
    duration: { type: String },
    pricing: {
      mrp: { type: Number, required: true },
      sale: { type: Number, required: true },
    },
    features: [{ type: String }],
    teachers: [{ type: String }],
    access: {
      live: { type: Boolean, default: true },
      recordings: { type: Boolean, default: true },
      notes: { type: Boolean, default: true },
      tests: { type: Boolean, default: true },
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
