const express = require("express");
const router = express.Router();

const {
  createComment,
  getComments,
  updateComment,
  deleteComment,
} = require("../controllers/commentController");

// Authentication middleware will be connected here.

router.get("/posts/:postId/comments", getComments);
router.post("/posts/:postId/comments", createComment);
router.patch("/comments/:commentId", updateComment);
router.delete("/comments/:commentId", deleteComment);

module.exports = router;