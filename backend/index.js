const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory store — no database needed
const submissions = [];

// POST /api/submit
app.post("/api/submit", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const entry = { id: submissions.length + 1, name, email, message, time: new Date().toLocaleString() };
  submissions.push(entry);

  res.status(201).json({ success: true, data: entry });
});

// GET /api/submissions
app.get("/api/submissions", (req, res) => {
  res.json(submissions);
});

app.listen(5000, () => console.log("Backend running on port 5000"));
