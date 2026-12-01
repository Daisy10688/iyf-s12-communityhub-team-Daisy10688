const express = require("express");
const { getAllPosts } = require("../controllers/postController");

const router = express.Router();

// Anyone can read posts, so there is no login check here
router.get("/", getAllPosts);

module.exports = router;