const asyncHandler = require("../utils/asyncHandler");
const Doubt = require("../models/Doubt");

const createDoubt = asyncHandler(async (req, res) => {
  const doubt = await Doubt.create(req.body);
  res.json(doubt);
});

const listDoubts = asyncHandler(async (req, res) => {
  const doubts = await Doubt.find().sort({ createdAt: -1 });
  res.json(doubts);
});

module.exports = { createDoubt, listDoubts };
