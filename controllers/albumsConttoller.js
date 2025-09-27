const db = require("../db");

// CREATE
exports.createAlbum = async (req, res) => {
  const { title, artist, year } = req.body;
  try {
    const [result] = await db.execute(
      "INSERT INTO albums (title, artist, year) VALUES (?, ?, ?)",
      [title, artist, year]
    );
    res.json({ message: "Album created", id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ
exports.getAlbums = async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM albums");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
exports.updateAlbum = async (req, res) => {
  const { id, title, artist, year } = req.body;
  try {
    await db.execute(
      "UPDATE albums SET title=?, artist=?, year=? WHERE id=?",
      [title, artist, year, id]
    );
    res.json({ message: "Album updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.deleteAlbum = async (req, res) => {
  const { id } = req.params;
  try {
    await db.execute("DELETE FROM albums WHERE id=?", [id]);
    res.json({ message: "Album deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
