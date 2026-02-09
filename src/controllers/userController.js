const asyncHandler = require("../utils/asyncHandler");
const User = require("../models/User");
const Product = require("../models/Product");
const ContentItem = require("../models/ContentItem");
const LiveClass = require("../models/LiveClass");
const Test = require("../models/Test");

const getMe = asyncHandler(async (req, res) => {
  const user =
    (await User.findOne().sort({ createdAt: 1 })) ||
    (await User.create({
      phone: "0000000000",
      category: "sslc",
      grade: "10th",
      examMonth: "Mar 2027",
      language: "kannada",
    }));
  res.json(user);
});

const updateMe = asyncHandler(async (req, res) => {
  const user = await User.findOne().sort({ createdAt: 1 });
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  Object.assign(user, req.body);
  await user.save();
  res.json(user);
});

const getHome = asyncHandler(async (req, res) => {
  const continueLearning = await ContentItem.findOne();
  const nextLive = await LiveClass.findOne().sort({ startTime: 1 });
  const testOfDay = await Test.findOne();
  const upgrade = await Product.findOne({ isActive: true });

  res.json({
    continueLearning,
    todayPlan: [],
    nextLive,
    testOfDay,
    upgrade: upgrade ? { show: true, productId: upgrade._id } : { show: false },
  });
});

module.exports = { getMe, updateMe, getHome };
