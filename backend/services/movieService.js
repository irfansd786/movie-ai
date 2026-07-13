const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

const csvFile = path.join(__dirname, "..", "data", "MovieGenre.csv");

let movies = [];

function loadMovies() {

    return new Promise((resolve, reject) => {

        if (movies.length) {
            return resolve(movies);
        }

        if (!fs.existsSync(csvFile)) {
            return reject(new Error("MovieGenre.csv not found"));
        }

        fs.createReadStream(csvFile)
            .pipe(csv())
            .on("data", (row) => {

                movies.push({

                    title:
                        row.Title ||
                        row.title ||
                        "",

                    genre:
                        row.Genre ||
                        row.genre ||
                        "",

                    rating:
                        parseFloat(
                            row["IMDB Score"] ||
                            row.rating ||
                            0
                        ),

                    year:
                        row.Year ||
                        row.year ||
                        "N/A",

                    overview:
                        row.Overview ||
                        row.overview ||
                        "",

                    poster:
                        row.Poster ||
                        row.poster ||
                        "",

                    imdb:
                        row["Imdb Link"] ||
                        row.imdb ||
                        ""

                });

            })
            .on("end", () => {

                console.log(`✅ Loaded ${movies.length} movies`);

                resolve(movies);

            })
            .on("error", reject);

    });

}

async function recommendMovies(message, limit = 5) {

    await loadMovies();

    const text = message.toLowerCase();

    let results = movies.filter(movie =>
        movie.genre &&
        movie.genre.toLowerCase().includes(text)
    );

    if (!results.length) {

        results = movies.filter(movie =>
            movie.title &&
            movie.title.toLowerCase().includes(text)
        );

    }

    if (!results.length) {

        results = movies.filter(movie =>
            movie.overview &&
            movie.overview.toLowerCase().includes(text)
        );

    }

    if (!results.length) {

        results = [...movies].sort(
            (a, b) => b.rating - a.rating
        );

    }

    return results
        .slice(0, limit)
        .map(movie =>
            `🎬 ${movie.title}\n⭐ ${movie.rating}\n🎭 ${movie.genre}`
        );

}

module.exports = {

    loadMovies,

    recommendMovies

};