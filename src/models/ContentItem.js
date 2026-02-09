const mongoose = require("mongoose");

const contentItemSchema = new mongoose.Schema(
  {
    category: { type: String, required: true, index: true },
    subject: { type: String, required: true },
    chapter: { type: String, required: true },
    topic: { type: String },
    type: {
      type: String,
      required: true,
      enum: ["video", "pdf", "mcq", "test", "live"],
    },
    title: { type: String, required: true },
    durationSeconds: { type: Number },
    access: { type: String, default: "free", enum: ["free", "paid"] },
    assets: [
      {
        assetType: { type: String },
        assetUrl: { type: String },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("ContentItem", contentItemSchema);
