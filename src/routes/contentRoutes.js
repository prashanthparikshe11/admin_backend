const express = require("express");
const { listContent, getContent } = require("../controllers/contentController");

const router = express.Router();

router.get("/", listContent);
router.get("/:id", getContent);

module.exports = router;
