const express = require("express");
const { getOpenCoupon, applyCoupon } = require("../controllers/couponController");

const router = express.Router();

router.get("/open", getOpenCoupon);
router.post("/apply", applyCoupon);

module.exports = router;
