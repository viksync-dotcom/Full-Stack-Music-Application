const db = require("../db");

// CREATE
exports.createSong = async (req, res) => {
  const { title, artist, album } = req.body;
  try {
    const [result] = await db.execute(
      "INSERT INTO songs (title, artist, album) VALUES (?, ?, ?)",
      [title, artist, album]
    );
    res.json({ message: "Song created", id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ
exports.getSongs = async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM songs");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
exports.updateSong = async (req, res) => {
  const { id, title, artist, album } = req.body;
  try {
    await db.execute(
      "UPDATE songs SET title=?, artist=?, album=? WHERE id=?",
      [title, artist, album, id]
    );
    res.json({ message: "Song updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.deleteSong = async (req, res) => {
  const { id } = req.params;
  try {
    await db.execute("DELETE FROM songs WHERE id=?", [id]);
    res.json({ message: "Song deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
