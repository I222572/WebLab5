let movieCollection = [];

function addMovie(title, director, genre, year) {
    let movie = {
        title: title,
        director: director,
        genre: genre,
        year: year
    };
    movieCollection.push(movie);
}

function listMovies() {
    if (movieCollection.length === 0) {
        return "No movies in collection.";
    }

    return movieCollection
        .map(movie =>
            `${movie.title} (${movie.year}) - Director: ${movie.director}, Genre: ${movie.genre}`
        )
        .join("\n");
}

function searchByDirector(director) {
    return movieCollection.filter(movie =>
        movie.director.toLowerCase() === director.toLowerCase()
    );
}

function searchByGenre(genre) {
    return movieCollection.filter(movie =>
        movie.genre.toLowerCase() === genre.toLowerCase()
    );
}

addMovie("Inception", "Christopher Nolan", "Sci-Fi", 2010);
addMovie("Interstellar", "Christopher Nolan", "Sci-Fi", 2014);
addMovie("Titanic", "James Cameron", "Romance", 1997);

console.log("All Movies:\n" + listMovies());

console.log("Search by Director (Christopher Nolan):");
console.log(searchByDirector("christopher nolan"));

console.log("Search by Genre (Sci-Fi):");
console.log(searchByGenre("sci-fi"));