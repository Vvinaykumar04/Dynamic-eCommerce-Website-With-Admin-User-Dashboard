
require('dotenv').config();

const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function test() {
    console.log('Starting database connection...');

    let connection;

    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: Number(process.env.DB_PORT),
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,

            ssl: {
                ca: fs.readFileSync(
                    path.join(__dirname, 'certs/ca.pem')
                )
            },

            enableCleartextPlugin: true
        });

        console.log('Database connected successfully!');

        const [rows] = await connection.query(
            'SELECT CURRENT_USER() AS user, DATABASE() AS db'
        );

        console.log('Connection Details:', rows);

    } catch (error) {
        console.error('Database Connection Failed:', error.message);

    } finally {
        if (connection) {
            await connection.end();
            console.log('Connection closed.');
        }
    }
}

test();
