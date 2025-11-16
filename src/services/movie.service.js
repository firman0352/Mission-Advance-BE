const { Movie } = require('../models');
const { Op } = require('sequelize');

const getMovies = async ({ genre, sortBy, order, search }) => {
    const where = {};
    const orderBy = [];

    if (genre) {
        where.genre = genre;
    }

    if (search) {
        where.title = {
            [Op.like]: `%${search}%`
        };
    }

    if (sortBy) {
        const sortFields = ['title', 'year', 'rating'];
        if (!sortFields.includes(sortBy)) {
            throw new Error('Invalid sort field');
        }
        const sortOrder = 
            typeof order === 'string' && order.toLowerCase() === 'desc' ? 'DESC' : 'ASC';

        orderBy.push([sortBy, sortOrder]);
    }

    const movies = await Movie.findAll({
        where,
        order: orderBy.length ? orderBy : undefined,
    });

    return movies;
};

module.exports = {
    getMovies,
};