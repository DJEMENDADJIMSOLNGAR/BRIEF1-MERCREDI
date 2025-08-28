
const express = require("express");
const db = require("./db/database");
const app = express();
const PORT = 8000;
app.use(express.json());
app.get("/books", (req, res) => {
  db.all("SELECT * FROM books", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});
app.post("/books", (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: "Le titre et l’auteur sont requis." });
  }
  const insert = "INSERT INTO books (title, author) VALUES (?, ?)";
  db.run(insert, [title, author], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: this.lastID, title, author });
  });
});

app.listen(PORT, () => {
  console.log(`📘 Serveur lancé sur http://localhost:${PORT}`);
});
