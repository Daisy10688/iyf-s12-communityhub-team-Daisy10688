const express = require("express");
const {
  getAllPosts,
  createPost,
  updatePost,
  deletePost,
} = require("../controllers/postController");
const { protect } = require("../middleware/AuthMiddleware");

const router = express.Router();

// Anyone can read posts
router.get("/", getAllPosts);

// Only logged-in users can create posts: protect runs first, then createPost
router.post("/", protect, createPost);

// Only the author can edit; protect checks the login first
router.put("/:id", protect, updatePost);

// Only the author can delete; protect checks the login first
router.delete("/:id", protect, deletePost);

module.exports = router;