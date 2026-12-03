const express = require("express");
const {
  getAllPosts,
  createPost,
  updatePost,
  deletePost,
  likePost,
  unlikePost,
} = require("../controllers/postController");

const { protect } = require("../middleware/AuthMiddleware");

const router = express.Router();

// Anyone can read posts
router.get("/", getAllPosts);

// Logged-in users can create posts
router.post("/", protect, createPost);

// Logged-in users can like and unlike posts
router.post("/:id/like", protect, likePost);
router.delete("/:id/like", protect, unlikePost);

// Only the author can edit or delete their posts
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

module.exports = router;
