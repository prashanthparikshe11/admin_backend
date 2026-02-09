const mongoose = require("mongoose");

const testSchema = new mongoose.Schema(
  {
    category: { type: String, required: true, index: true },
    type: {
      type: String,
      required: true,
      enum: ["topic", "chapter", "grand", "previous"],
    },
    title: { type: String, required: true },
    durationSeconds: { type: Number, required: true },
    totalMarks: { type: Number, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Test", testSchema);
