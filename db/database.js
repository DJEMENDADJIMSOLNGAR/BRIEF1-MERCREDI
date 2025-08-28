const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./books.db', (err) => {
  if (err) {
    console.error("Erreur d'ouverture de la base : " + err.message);
  } else {
    db.run(`CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      author TEXT NOT NULL
    )`);
  }
});

module.exports = db;
