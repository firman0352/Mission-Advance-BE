const movieService = require("../services/movie.service");

const getMovies = async (req, res) => {
  try {
    const { genre, sortBy, order, search } = req.query;

    const movies = await movieService.getMovies({
      genre,
      sortBy,
      order,
      search,
    });

    res.status(200).json(movies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getMovies,
};
