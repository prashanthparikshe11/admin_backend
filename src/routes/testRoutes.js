const express = require("express");
const { listTests, startTest, submitTest } = require("../controllers/testController");

const router = express.Router();

router.get("/", listTests);
router.post("/:id/start", startTest);
router.post("/:id/submit", submitTest);

module.exports = router;
