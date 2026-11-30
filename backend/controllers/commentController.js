
const mongoose = require("mongoose");
const Comment = require("../models/Comment");
const Post = require("../models/Post");

// Validate comment content
const validateContent = (content) => {
  if (typeof content !== "string" || !content.trim()) {
    return "Comment content is required";
  }

  if (content.trim().length > 1000) {
    return "Comment must be 1000 characters or fewer";
  }

  return null;
};

// CREATE COMMENT
exports.createComment = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const { content } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(postId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid post ID",
      });
    }

    const validationError = validateContent(content);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    const comment = await Comment.create({
      content: content.trim(),
      post: postId,
      author: req.user._id,
    });

    await comment.populate("author", "name email");

    return res.status(201).json({
      success: true,
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

// GET COMMENTS FOR A POST
exports.getComments = async (req, res, next) => {
  try {
    const { postId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(postId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid post ID",
      });
    }

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    const comments = await Comment.find({ post: postId })
      .populate("author", "name")
      .sort({ createdAt: 1 });

    return res.status(200).json({
      success: true,
      data: comments,
    });
  } catch (error) {
    next(error);
  }
};

// EDIT COMMENT
exports.updateComment = async (req, res, next) => {
  try {
    const { commentId } = req.params;
    const { content } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(commentId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid comment ID",
      });
    }

    const validationError = validateContent(content);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const comment = await Comment.findById(commentId);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    if (comment.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You cannot edit another user's comment",
      });
    }

    comment.content = content.trim();
    await comment.save();
    await comment.populate("author", "name");

    return res.status(200).json({
      success: true,
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE COMMENT
exports.deleteComment = async (req, res, next) => {
  try {
    const { commentId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(commentId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid comment ID",
      });
    }

    const comment = await Comment.findById(commentId);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    if (comment.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You cannot delete another user's comment",
      });
    }

    await comment.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
