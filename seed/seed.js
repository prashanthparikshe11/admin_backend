require("dotenv").config();
const mongoose = require("mongoose");
const connectDb = require("../src/config/db");

const Product = require("../src/models/Product");
const ContentItem = require("../src/models/ContentItem");
const Test = require("../src/models/Test");
const Question = require("../src/models/Question");
const LiveClass = require("../src/models/LiveClass");
const Coupon = require("../src/models/Coupon");

const seed = async () => {
  await connectDb();

  await Promise.all([
    Product.deleteMany({}),
    ContentItem.deleteMany({}),
    Test.deleteMany({}),
    Question.deleteMany({}),
    LiveClass.deleteMany({}),
    Coupon.deleteMany({}),
  ]);

  await mongoose.connection.collection("users").deleteMany({});

  const products = await Product.insertMany([
    {
      category: "sslc",
      type: "full_year",
      title: "SSLC Full-Year Batch",
      duration: "10 months",
      pricing: { mrp: 5999, sale: 3499 },
      features: ["Live classes", "Recorded videos", "Tests"],
      teachers: ["Ravi Sir", "Meera Ma'am"],
    },
    {
      category: "puc_science",
      type: "crash",
      title: "PUC Science Crash Course",
      duration: "2 months",
      pricing: { mrp: 2999, sale: 1499 },
      features: ["Revision videos", "Grand tests"],
      teachers: ["Arjun Sir"],
    },
  ]);

  await mongoose.connection.collection("users").insertOne({
    phone: "9999999999",
    category: "sslc",
    grade: "10th",
    examMonth: "Mar 2027",
    language: "kannada",
    settings: { notifications: true, dataSaver: false },
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  await ContentItem.insertMany([
    {
      category: "sslc",
      subject: "Mathematics",
      chapter: "Algebra",
      topic: "Quadratic Equations",
      type: "video",
      title: "Intro to Quadratics",
      durationSeconds: 900,
      access: "free",
      assets: [{ assetType: "hls", assetUrl: "https://cdn.example/hls.m3u8" }],
    },
    {
      category: "puc_science",
      subject: "Physics",
      chapter: "Kinematics",
      topic: "Motion in 1D",
      type: "pdf",
      title: "Motion Notes",
      access: "paid",
      assets: [{ assetType: "pdf", assetUrl: "https://cdn.example/notes.pdf" }],
    },
  ]);

  const test = await Test.create({
    category: "sslc",
    type: "chapter",
    title: "Algebra Chapter Test",
    durationSeconds: 1800,
    totalMarks: 50,
  });

  await Question.insertMany([
    {
      testId: test._id,
      questionText: "Solve x^2 - 5x + 6 = 0",
      options: ["x=2,3", "x=1,6", "x=3,4", "x=2,4"],
      correctIndex: 0,
      explanation: "Factorization gives (x-2)(x-3)=0.",
    },
  ]);

  await LiveClass.insertMany([
    {
      title: "SSLC Math Live: Quadratics",
      subject: "Mathematics",
      teacher: "Ravi Sir",
      startTime: new Date(Date.now() + 86400000),
      endTime: new Date(Date.now() + 90000000),
      joinLink: "https://live.example/join/1",
      accessProducts: [products[0]._id],
    },
  ]);

  await Coupon.insertMany([
    {
      code: "OPEN100",
      type: "open",
      discountPercent: 10,
      usageLimit: 1000,
    },
  ]);

  await mongoose.connection.close();
  console.log("Seed complete");
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
