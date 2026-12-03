const express = require("express");
const router = express.Router();

const {
  createComment,
  getComments,
  updateComment,
  deleteComment,
} = require("../controllers/commentController");
const { protect } = require("../middleware/AuthMiddleware");

router.get("/posts/:postId/comments", getComments);
router.post("/posts/:postId/comments", protect, createComment);
router.patch("/comments/:commentId", protect, updateComment);
router.delete("/comments/:commentId", protect, deleteComment);

module.exports = router;