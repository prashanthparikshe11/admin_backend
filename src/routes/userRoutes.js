const express = require("express");
const { getMe, updateMe, getHome } = require("../controllers/userController");

const router = express.Router();

router.get("/me", getMe);
router.patch("/me", updateMe);
router.get("/home", getHome);

module.exports = router;
