const express = require("express");
const db = require("./db");

const app = express();

app.get("/users", async (req, res) => {
  try {
    const [users] = await db.query("SELECT * FROM lc_customers");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
