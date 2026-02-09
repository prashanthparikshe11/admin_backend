const asyncHandler = require("../utils/asyncHandler");

const createOrder = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  res.json({
    orderId: "order_stub",
    amount: 999,
    currency: "INR",
    keyId: "rzp_key_stub",
    productId,
  });
});

const verifyPayment = asyncHandler(async (req, res) => {
  res.json({ status: "verified" });
});

module.exports = { createOrder, verifyPayment };
