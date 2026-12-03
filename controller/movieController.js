const Movie = require("../model/movieModel");

function listMovie(req, res) {
  return res.json(Movie.getAllMovies());
}

function addMovie(req, res) {
        const { title, director, year } = req.body || {};
        if (!title || !director || !year) {
            return res.status(400).json({ error: "All fields are required" });
        }
        Movie.createMovie(title, director, year); 
        return res.status(201).json({ message: "Movie created"});
}

function getMovie(req, res) {
    const movie = Movie.getMovieById(req.params.id);
    if (!movie) return res.status(404).json({ error: "Movie not found" });
    return res.json(movie);
}

function updateMovie(req, res) {
    const { title, director, year } = req.body || {};
    if (!title || !director || !year) {
        return res.status(400).json({ error: "All fields are required" });
    }
    const updated = Movie.updateMovieById(req.params.id, title, director, year);
    if (!updated) return res.status(404).json({ error: "Movie not found" });
    return res.json(Movie.getMovieById(req.params.id));
}

function deleteMovie(req, res) {
    const deleted = Movie.deleteMovieById(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Movie not found" });
    return res.status(204).send();
}
module.exports = { listMovie, addMovie, getMovie, 
  updateMovie, deleteMovie};
