const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true },
    type: { type: String, required: true, enum: ["open", "restricted"] },
    discountPercent: { type: Number, required: true },
    validTill: { type: Date },
    usageLimit: { type: Number },
    restrictedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Coupon", couponSchema);
