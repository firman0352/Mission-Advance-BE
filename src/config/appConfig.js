require('dotenv').config();

module.exports = {
    appPort: process.env.PORT || 3000,
    jwtSecret: process.env.JWT_SECRET
};