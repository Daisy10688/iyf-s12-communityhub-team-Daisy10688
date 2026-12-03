const Post = require("../models/Post");
const Comment = require("../models/Comment");

// GET /api/posts - list all posts, newest first
const getAllPosts = async (req, res, next) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })        // newest first
      .populate("author", "name");    // replace the author id with { _id, name }

    res.status(200).json({ success: true, data: posts });
  } catch (error) {
    next(error); // the error handler in app.js replies with a 500
  }
};

// POST /api/posts - create a post (login required)
const createPost = async (req, res, next) => {
  try {
    const { content, topic } = req.body || {};

    // Both values must be text, otherwise Mongoose would try to convert them
    if (typeof content !== "string" || typeof topic !== "string") {
      return res.status(400).json({
        success: false,
        message: "Content and topic must be provided as text",
      });
    }

    // The author comes from the login token (set by protect), not from the body
    const post = await Post.create({
      content,
      topic,
      author: req.user._id,
    });

    await post.populate("author", "name");

    res.status(201).json({ success: true, data: post });
  } catch (error) {
    // Rules from the Post model (empty content, too long, wrong topic)
    if (error.name === "ValidationError") {
      const message = Object.values(error.errors)
        .map((problem) => problem.message)
        .join(", ");
      return res.status(400).json({ success: false, message });
    }
    next(error);
  }
};

// PUT /api/posts/:id - edit your own post (login required)
const updatePost = async (req, res, next) => {
  try {
    const { content, topic } = req.body || {};

    // The user must send at least one thing to change
    if (content === undefined && topic === undefined) {
      return res.status(400).json({
        success: false,
        message: "Provide content or topic to update",
      });
    }

    // Anything sent must be text
    if (
      (content !== undefined && typeof content !== "string") ||
      (topic !== undefined && typeof topic !== "string")
    ) {
      return res.status(400).json({
        success: false,
        message: "Content and topic must be provided as text",
      });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found" });
    }

    // Only the author may edit their own post
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can only edit your own posts",
      });
    }

    if (content !== undefined) post.content = content;
    if (topic !== undefined) post.topic = topic;

    await post.save(); // runs the model's rules again (required, length, topic list)
    await post.populate("author", "name");

    res.status(200).json({ success: true, data: post });
  } catch (error) {
    if (error.name === "ValidationError") {
      const message = Object.values(error.errors)
        .map((problem) => problem.message)
        .join(", ");
      return res.status(400).json({ success: false, message });
    }
    next(error); // a malformed id becomes "Invalid ID format" through app.js
  }
};

// DELETE /api/posts/:id - delete your own post (login required)
const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found" });
    }

    // Only the author may delete their own post
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own posts",
      });
    }

    await post.deleteOne();

    // Remove the comments that belonged to this post so none are left orphaned
    await Comment.deleteMany({ post: post._id });

    res.status(200).json({ success: true, message: "Post deleted" });
  } catch (error) {
    next(error); // a malformed id becomes "Invalid ID format" through app.js
  }
};

// POST /api/posts/:id/like - like a post
const likePost = async (req, res, next) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { likes: req.user._id } },
      { new: true }
    );

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    res.status(200).json({ success: true, data: post });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/posts/:id/like - unlike a post
const unlikePost = async (req, res, next) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $pull: { likes: req.user._id } },
      { new: true }
    );

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    res.status(200).json({ success: true, data: post });
  } catch (error) {
    next(error);
  }
};
module.exports = { getAllPosts, createPost, updatePost, deletePost, likePost, unlikePost };