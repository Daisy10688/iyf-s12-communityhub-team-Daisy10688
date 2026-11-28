
const express = require("express");
const cors = require("cors");

const commentRoutes = require("./routes/commentRoutes");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.use("/api", commentRoutes);

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "MamaCare API is running" });
});

// If no route matched
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Error handler
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ success: false, message: "Server error" });
});

module.exports = app;
