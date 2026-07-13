const express = require("express");
const router = express.Router();
const { getUsers, updateProfile, getDashboardStats } = require("../controllers/userController");
const { protect, admin } = require("../middleware/authMiddleware");

router.get("/", protect, admin, getUsers);
router.get("/stats", protect, admin, getDashboardStats);
router.put("/profile", protect, updateProfile);

module.exports = router;
