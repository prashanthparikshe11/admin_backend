const asyncHandler = require("../utils/asyncHandler");
const Product = require("../models/Product");
const ContentItem = require("../models/ContentItem");
const LiveClass = require("../models/LiveClass");
const Coupon = require("../models/Coupon");

const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

const createContent = asyncHandler(async (req, res) => {
  const content = await ContentItem.create(req.body);
  res.json(content);
});

const createLive = asyncHandler(async (req, res) => {
  const live = await LiveClass.create(req.body);
  res.json(live);
});

const createCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.create(req.body);
  res.json(coupon);
});

module.exports = { createProduct, createContent, createLive, createCoupon };
