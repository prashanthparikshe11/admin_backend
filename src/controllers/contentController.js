const asyncHandler = require("../utils/asyncHandler");
const ContentItem = require("../models/ContentItem");

const listContent = asyncHandler(async (req, res) => {
  const query = {};
  ["subject", "chapter", "topic"].forEach((key) => {
    if (req.query[key]) query[key] = req.query[key];
  });
  const items = await ContentItem.find(query).sort({ createdAt: -1 });
  res.json(items);
});

const getContent = asyncHandler(async (req, res) => {
  const item = await ContentItem.findById(req.params.id);
  if (!item) {
    return res.status(404).json({ message: "Content not found" });
  }
  res.json(item);
});

module.exports = { listContent, getContent };
