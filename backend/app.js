
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const app = express();


// Middleware
// CLIENT_URL can hold several addresses separated by commas
const allowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((address) => address.trim())
  .filter(Boolean);

app.use(cors({ origin: allowedOrigins }));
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

// Posts routes will be added here later.

// If no route matched
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error(error);

  res.status(500).json({
    success: false,
    message: "Server error",
  });
});

module.exports = app;
