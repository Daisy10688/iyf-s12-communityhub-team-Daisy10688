const express = require("express");
const { getAllPosts, createPost } = require("../controllers/postController");
const { protect } = require("../middleware/AuthMiddleware");

const router = express.Router();

// Anyone can read posts
router.get("/", getAllPosts);

// Only logged-in users can create posts: protect runs first, then createPost
router.post("/", protect, createPost);

module.exports = router;