const express = require("express");
const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

const router = express.Router();

const csvPath = path.join(__dirname, "..", "data", "MovieGenre.csv");

let movies = [];

/* ==========================
   LOAD CSV
========================== */

function loadMovies() {
  return new Promise((resolve, reject) => {

    if (movies.length) {
      return resolve(movies);
    }

    if (!fs.existsSync(csvPath)) {
      return reject(new Error("MovieGenre.csv not found"));
    }

    fs.createReadStream(csvPath)
      .pipe(csv())
      .on("data", (row) => {

        const title = row.Title || "";

        const yearMatch = title.match(/\((\d{4})\)$/);

        movies.push({

          id: Number(row.imdbId) || movies.length + 1,

          title,

          genre: row.Genre || "",

          rating: Number(row["IMDB Score"]) || 0,

          year: yearMatch ? yearMatch[1] : "",

          overview: "",

          poster: row.Poster || "",

          imdbLink: row["Imdb Link"] || ""

        });

      })

      .on("end", () => {

        console.log(`✅ Loaded ${movies.length} movies`);

        resolve(movies);

      })

      .on("error", reject);

  });
}

/* ==========================
   PAGINATION
========================== */

function paginate(list, page = 1, limit = 20) {

  page = Number(page);
  limit = Number(limit);

  const start = (page - 1) * limit;
  const end = start + limit;

  return {

    page,

    limit,

    totalMovies: list.length,

    totalPages: Math.ceil(list.length / limit),

    movies: list.slice(start, end)

  };

}

/* ==========================
   ALL MOVIES
========================== */

router.get("/", async (req, res) => {

  try {

    const page = req.query.page || 1;

    const data = await loadMovies();

    res.json(paginate(data, page));

  } catch (err) {

    res.status(500).json({

      success: false,

      message: err.message

    });

  }

});

/* ==========================
   SEARCH
========================== */

router.get("/search", async (req, res) => {

  try {

    const page = req.query.page || 1;

    const keyword = (req.query.name || "").toLowerCase();

    const data = await loadMovies();

    const filtered = data.filter(movie =>

      movie.title.toLowerCase().includes(keyword) ||

      movie.genre.toLowerCase().includes(keyword)

    );

    res.json(paginate(filtered, page));

  } catch (err) {

    res.status(500).json({

      success: false,

      message: err.message

    });

  }

});

/* ==========================
   POPULAR
========================== */

router.get("/popular", async (req, res) => {

  try {

    const page = req.query.page || 1;

    const data = await loadMovies();

    const sorted = [...data].sort(

      (a, b) => b.rating - a.rating

    );

    res.json(paginate(sorted, page));

  } catch (err) {

    res.status(500).json({

      success: false,

      message: err.message

    });

  }

});

/* ==========================
   TOP RATED
========================== */

router.get("/top-rated", async (req, res) => {

  try {

    const page = req.query.page || 1;

    const data = await loadMovies();

    const sorted = [...data].sort(

      (a, b) => b.rating - a.rating

    );

    res.json(paginate(sorted, page));

  } catch (err) {

    res.status(500).json({

      success: false,

      message: err.message

    });

  }

});

/* ==========================
   UPCOMING
========================== */

router.get("/upcoming", async (req, res) => {

  try {

    const page = req.query.page || 1;

    const currentYear = new Date().getFullYear();

    const data = await loadMovies();

    const upcoming = data.filter(

      movie => Number(movie.year) >= currentYear

    );

    res.json(paginate(upcoming, page));

  } catch (err) {

    res.status(500).json({

      success: false,

      message: err.message

    });

  }

});

/* ==========================
   MOVIE DETAILS
========================== */

router.get("/:id", async (req, res) => {

  try {

    const data = await loadMovies();

    const movie = data.find(

      m => String(m.id) === req.params.id

    );

    if (!movie) {

      return res.status(404).json({

        success: false,

        message: "Movie not found"

      });

    }

    res.json(movie);

  } catch (err) {

    res.status(500).json({

      success: false,

      message: err.message

    });

  }

});

module.exports = router;