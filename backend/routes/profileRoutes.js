const express = require("express");
const { getProfile, updateProfile } = require("../controllers/profileController");
const { protect } = require("../middleware/AuthMiddleware");

const router = express.Router();

// Both routes need a login, and always work on the logged-in user's own profile
router.get("/", protect, getProfile);
router.put("/", protect, updateProfile);

module.exports = router;