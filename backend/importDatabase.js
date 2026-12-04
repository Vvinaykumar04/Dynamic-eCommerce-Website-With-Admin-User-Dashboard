
require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

const importDatabase = async () => {
    let connection;

    try {
        console.log('Reading SQL file...');

        // Read SQL file
        const sqlFile = fs.readFileSync(
            path.join(__dirname, 'dynamic_website.sql'),
            'utf8'
        );

        console.log('Connecting to TiDB...');

        // Database connection
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: Number(process.env.DB_PORT),
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,

            ssl: {
                ca: fs.readFileSync(
                    path.join(__dirname, 'certs', 'ca.pem')
                )
            },

            enableCleartextPlugin: true,

            multipleStatements: true
        });

        console.log('TiDB Connected Successfully!');

        // Execute complete SQL file
        console.log('Importing database...');

        await connection.query(sqlFile);

        console.log('Database Imported Successfully!');

        // Verify imported tables
        const [tables] = await connection.query(
            'SHOW TABLES'
        );

        console.log('\nImported Tables:');

        tables.forEach((table) => {
            console.log(Object.values(table)[0]);
        });

        console.log('\nTotal Tables:', tables.length);

    } catch (error) {
        console.error('\nDatabase Import Failed:');
        console.error(error.message);

    } finally {
        if (connection) {
            await connection.end();
            console.log('\nDatabase Connection Closed.');
        }
    }
};

importDatabase();
