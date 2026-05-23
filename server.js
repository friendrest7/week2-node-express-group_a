const express = require("express");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// JSON parsing
app.use(express.json());

// Custom middleware to log requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Serve static HTML page at /
app.use(express.static("public"));

// POST /user
app.post("/user", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: "Name and email are required",
    });
  }

  res.json({
    message: `Hello, ${name}!`,
    email: email,
  });
});

// GET /user/:id
app.get("/user/:id", (req, res) => {
  res.json({
    message: `User ${req.params.id} profile`,
  });
});

// Error handling
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});