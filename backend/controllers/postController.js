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

module.exports = { getAllPosts };