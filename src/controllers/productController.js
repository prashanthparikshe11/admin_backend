const asyncHandler = require("../utils/asyncHandler");
const Product = require("../models/Product");

const listProducts = asyncHandler(async (req, res) => {
  const query = {};
  if (req.query.category) {
    query.category = req.query.category;
  }
  const products = await Product.find(query).sort({ createdAt: -1 });
  res.json(products);
});

const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(product);
});

module.exports = { listProducts, getProduct };
