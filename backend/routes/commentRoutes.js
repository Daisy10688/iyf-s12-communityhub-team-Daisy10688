const express = require("express");
const router = express.Router();

const {
  createComment,
  getComments,
  updateComment,
  deleteComment,
} = require("../controllers/commentController");
const { protect } = require("../middleware/AuthMiddleware");

// Anyone can read comments
router.get("/posts/:postId/comments", getComments);

// Only logged-in users can create, edit or delete comments
router.post("/posts/:postId/comments", protect, createComment);
router.patch("/comments/:commentId", protect, updateComment);
router.delete("/comments/:commentId", protect, deleteComment);

module.exports = router;