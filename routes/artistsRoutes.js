const express = require("express");
const router = express.Router();
const artistsController = require("../controllers/artistsController");

router.post("/", artistsController.createArtist);
router.get("/", artistsController.getArtists);
router.put("/", artistsController.updateArtist);
router.delete("/:id", artistsController.deleteArtist);

module.exports = router;
