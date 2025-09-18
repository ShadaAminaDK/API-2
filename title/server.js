const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ ok: true, message: "Title API running" });
});

app.post("/titles", (req, res) => {
  const { title } = req.body || {};
  if (!title || !String(title).trim()) {
    return res.status(400).json({ error: "title is required" });
  }
  res.status(201).json({ id: Date.now(), title: String(title).trim() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Title API on http://localhost:${PORT}`));