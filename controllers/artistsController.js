const db = require("../db");

// CREATE
exports.createArtist = async (req, res) => {
  const { name } = req.body;
  try {
    const [result] = await db.execute("INSERT INTO artists (name) VALUES (?)", [name]);
    res.json({ message: "Artist created", id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ
exports.getArtists = async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM artists");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
exports.updateArtist = async (req, res) => {
  const { id, name } = req.body;
  try {
    await db.execute("UPDATE artists SET name=? WHERE id=?", [name, id]);
    res.json({ message: "Artist updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.deleteArtist = async (req, res) => {
  const { id } = req.params;
  try {
    await db.execute("DELETE FROM artists WHERE id=?", [id]);
    res.json({ message: "Artist deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
