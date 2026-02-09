const asyncHandler = require("../utils/asyncHandler");
const User = require("../models/User");

const sendOtp = asyncHandler(async (req, res) => {
  const { phone } = req.body;
  if (!phone) {
    return res.status(400).json({ message: "phone required" });
  }
  res.json({ success: true, otpId: "otp_stub" });
});

const verifyOtp = asyncHandler(async (req, res) => {
  const { phone } = req.body;
  if (!phone) {
    return res.status(400).json({ message: "phone required" });
  }
  let user = await User.findOne({ phone });
  if (!user) {
    user = await User.create({ phone });
  }
  res.json({ token: "token_stub", user });
});

module.exports = { sendOtp, verifyOtp };
