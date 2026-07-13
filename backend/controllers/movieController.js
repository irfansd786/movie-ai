// controllers/movieController.js

const getMovies = (req, res) => {

    res.json({
        message: "Movies Controller Ready"
    });

};

module.exports = {
    getMovies
};