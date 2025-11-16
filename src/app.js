const express = require('express');
require('dotenv').config();

const db = require('./models');
const routes = require('./routes');

const app = express();
const port = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(routes);

app.use((req, res) => {
    res.status(404).json({ error: 'Not Found' });
});

const start = async () => {
    try {
        await db.sequelize.authenticate();
        console.log('Database connected successfully.');

        app.listen(port, () => {
            console.log(`Server is running at http://localhost:${port}`);
        });
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

start();

module.exports = app;