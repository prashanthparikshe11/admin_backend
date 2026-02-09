const asyncHandler = require("../utils/asyncHandler");
const LiveClass = require("../models/LiveClass");

const listLive = asyncHandler(async (req, res) => {
  const lives = await LiveClass.find().sort({ startTime: 1 });
  res.json(lives);
});

const markAttendance = asyncHandler(async (req, res) => {
  res.json({ message: "attendance stub" });
});

module.exports = { listLive, markAttendance };
