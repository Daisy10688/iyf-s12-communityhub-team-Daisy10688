
const express = require("express");
const cors = require("cors");

const commentRoutes = require("./routes/commentRoutes");
const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const profileRoutes = require("./routes/profileRoutes");

const app = express();

// CORS: Support multiple comma-separated frontend addresses

const allowedOrigins = [
  "https://iyf-s12-communityhub-team-daisy1068.vercel.app",
  "http://localhost:5173",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());


// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "MamaCare API is running",
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Posts API routes
app.use("/api/posts", postRoutes);
// Profile routes
app.use("/api/users", profileRoutes);

// Comments API routes
app.use("/api", commentRoutes);

// Profile API routes
app.use("/api/profile", profileRoutes);

// If no route matched
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Error handler
app.use((error, req, res, next) => {
  console.error(error);

  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID format",
    });
  }

  if (
    error instanceof SyntaxError &&
    error.status === 400 &&
    "body" in error
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON request body",
    });
  }

  return res.status(500).json({
    success: false,
    message: "Server error",
  });
});

module.exports = app;