const express = require("express");
const { createDoubt, listDoubts } = require("../controllers/doubtController");

const router = express.Router();

router.post("/", createDoubt);
router.get("/", listDoubts);

module.exports = router;
