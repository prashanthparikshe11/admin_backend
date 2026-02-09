const asyncHandler = require("../utils/asyncHandler");
const Test = require("../models/Test");

const listTests = asyncHandler(async (req, res) => {
  const query = {};
  if (req.query.type) query.type = req.query.type;
  const tests = await Test.find(query).sort({ createdAt: -1 });
  res.json(tests);
});

const startTest = asyncHandler(async (req, res) => {
  res.json({ attemptId: "attempt_stub", startedAt: new Date().toISOString() });
});

const submitTest = asyncHandler(async (req, res) => {
  res.json({ score: 0, accuracy: 0, timePerQuestion: 0, topicBreakdown: [] });
});

module.exports = { listTests, startTest, submitTest };
