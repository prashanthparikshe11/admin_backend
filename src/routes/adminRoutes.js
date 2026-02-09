const express = require("express");
const {
  createProduct,
  createContent,
  createLive,
  createCoupon,
} = require("../controllers/adminController");

const router = express.Router();

router.post("/products", createProduct);
router.post("/content", createContent);
router.post("/live", createLive);
router.post("/coupons", createCoupon);

module.exports = router;
