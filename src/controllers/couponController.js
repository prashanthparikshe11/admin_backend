const asyncHandler = require("../utils/asyncHandler");
const Coupon = require("../models/Coupon");

const getOpenCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findOne({ type: "open", isActive: true }).sort({
    createdAt: -1,
  });
  res.json(coupon || {});
});

const applyCoupon = asyncHandler(async (req, res) => {
  const { code } = req.body;
  const coupon = await Coupon.findOne({ code, isActive: true });
  if (!coupon) {
    return res.status(404).json({ message: "Coupon invalid" });
  }
  res.json({ discountedPrice: 0, coupon });
});

module.exports = { getOpenCoupon, applyCoupon };
