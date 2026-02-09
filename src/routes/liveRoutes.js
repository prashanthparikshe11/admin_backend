const express = require("express");
const { listLive, markAttendance } = require("../controllers/liveController");

const router = express.Router();

router.get("/", listLive);
router.post("/:id/attendance", markAttendance);

module.exports = router;
