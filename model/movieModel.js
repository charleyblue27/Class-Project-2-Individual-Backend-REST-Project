const db = require("../config/dbConnect");

function createMovie (title, director, year){
    db.prepare(`
        INSERT INTO movies (title, director, year)
        VALUES (?,?,?)
        `).run(title, director, year);
}

function getAllMovies() {
    return db.prepare("SELECT * FROM movies").all();
}

function getMovieById(id) {
    return db.prepare("SELECT * FROM movies WHERE id = ?").get(id);
}

function updateMovieById(id, title, director, year) {
    const result = db.prepare(`
        UPDATE movies SET title = ?, director = ?, year = ? WHERE id = ?
    `).run(title, director, year, id);
    return result.changes > 0;
}

function deleteMovieById(id) {
    const result = db.prepare("DELETE FROM movies WHERE id = ?").run(id);
    return result.changes > 0;
}

function searchMovieByTitle(title) {
    return db.prepare(`
        SELECT * FROM movies WHERE title = ?
    `).all(title);
}

module.exports = {createMovie, getAllMovies, getMovieById, updateMovieById, deleteMovieById, searchMovieByTitle};
