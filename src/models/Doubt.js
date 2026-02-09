const mongoose = require("mongoose");

const doubtSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
    subject: { type: String },
    chapter: { type: String },
    message: { type: String, required: true },
    screenshotUrl: { type: String },
    status: { type: String, default: "open" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doubt", doubtSchema);
