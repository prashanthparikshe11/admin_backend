const express = require("express");

const authRoutes = require("./authRoutes");
const userRoutes = require("./userRoutes");
const productRoutes = require("./productRoutes");
const contentRoutes = require("./contentRoutes");
const liveRoutes = require("./liveRoutes");
const testRoutes = require("./testRoutes");
const paymentRoutes = require("./paymentRoutes");
const couponRoutes = require("./couponRoutes");
const doubtRoutes = require("./doubtRoutes");
const adminRoutes = require("./adminRoutes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/products", productRoutes);
router.use("/content", contentRoutes);
router.use("/live", liveRoutes);
router.use("/tests", testRoutes);
router.use("/payments", paymentRoutes);
router.use("/coupons", couponRoutes);
router.use("/doubts", doubtRoutes);
router.use("/admin", adminRoutes);

module.exports = router;
