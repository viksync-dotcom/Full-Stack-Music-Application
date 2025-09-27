const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const artistsRoutes = require("./routes/artistsRoutes");
const songsRoutes = require("./routes/songsRoutes");
const albumsRoutes = require("./routes/albumsRoutes");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

app.use("/artists", artistsRoutes);
app.use("/songs", songsRoutes);
app.use("/albums", albumsRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

