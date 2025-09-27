const express = require("express");
const router = express.Router();
const albumsController = require("../controllers/albumsController");

router.post("/", albumsController.createAlbum);
router.get("/", albumsController.getAlbums);
router.put("/", albumsController.updateAlbum);
router.delete("/:id", albumsController.deleteAlbum);

module.exports = router;

