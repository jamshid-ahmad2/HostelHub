const pool = require('./db');

pool.query('SELECT NOW()')
    .then(() => {
        console.log('PostgreSQL connected successfully');
        pool.end();
    })
    .catch((error) => {
        console.error('Database connection failed:', error.message);
        pool.end();
    });