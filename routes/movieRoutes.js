const express = require("express");
const router = express.Router();
const controller = require("../controller/movieController");

router.route("/")
    .get(controller.listMovie)
    .post(controller.addMovie);

router.get("/search", controller.searchMovie);
    
router.route("/:id")
    .get(controller.getMovie)
    .put(controller.updateMovie)
    .delete(controller.deleteMovie);

module.exports = router;
