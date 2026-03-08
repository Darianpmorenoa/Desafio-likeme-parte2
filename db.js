require('dotenv').config(); 
const { Pool } = require('pg');

const pool = new Pool({
    host: 'localhost',
    user: 'postgres',
    password: process.env.DB_PASSWORD, 
    database: 'likeme',
    port: 5432,
    allowExitOnIdle: true
});

module.exports = pool;