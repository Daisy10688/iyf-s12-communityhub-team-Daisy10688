const Post = require("../models/Post");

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

module.exports = { getAllPosts, createPost };