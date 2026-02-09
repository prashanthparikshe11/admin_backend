const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    phone: { type: String, required: true, unique: true, index: true },
    role: { type: String, default: "student" },
    category: { type: String },
    grade: { type: String },
    examMonth: { type: String },
    language: { type: String, default: "kannada" },
    settings: {
      notifications: { type: Boolean, default: true },
      dataSaver: { type: Boolean, default: false },
    },
    entitlements: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
