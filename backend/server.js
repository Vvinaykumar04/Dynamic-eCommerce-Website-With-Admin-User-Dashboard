
require('dotenv').config();

const express = require('express');

const corsMiddleware = require('./middleware/corsMiddleware');
const validateContact = require('./validators/contactValidator');

const productRoutes = require('./routes/productRoutes');
const aboutRoutes = require('./routes/aboutRoutes');
const authRoutes = require('./routes/authRoutes');
const homeRoutes = require('./routes/homeRoutes');

const { db, testConnection } = require('./config/db');

const app = express();


// ===============================
// Middleware
// ===============================

app.use(corsMiddleware);

app.use(express.json());

app.use(express.urlencoded({ extended: true }));


// ===============================
// Environment Variables
// ===============================

const PORT = process.env.PORT || 5000;


// ===============================
// Authentication Routes
// ===============================

app.use('/api/auth', authRoutes);


// ===============================
// Home Routes
// ===============================

app.use('/api/home', homeRoutes);


// ===============================
// Product Routes
// ===============================

app.use('/api/products', productRoutes);


// ===============================
// About Routes
// ===============================

app.use('/api/about', aboutRoutes);


// ===============================
// Contact Page API
// ===============================

app.get('/api/contact', async (req, res) => {

    try {

        const contactsql = `
            SELECT * FROM contact_content LIMIT 1
        `;

        const [result] = await db.query(contactsql);

        return res.json(result);

    } catch (error) {

        console.error('Contact Page Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch Contact Page content'
        });

    }

});


// ===============================
// Contact Form API
// ===============================

app.post('/api/contactMessage', validateContact, async (req, res) => {

    try {

        const { name, email, phone, subject, message } =
            req.validatedContact;

        const sql = `
            INSERT INTO contact_messages
            (name, email, phone, subject, message)
            VALUES (?, ?, ?, ?, ?)
        `;

        const values = [
            name,
            email,
            phone,
            subject,
            message
        ];

        await db.query(sql, values);

        return res.status(201).json({
            success: true,
            message: 'Your message has been submitted successfully!'
        });

    } catch (error) {

        console.error('Contact Message Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to submit your message'
        });

    }

});


app.get('/api/health', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT 1 AS connected');

        res.json({
            status: 'success',
            database: 'connected',
            result: rows
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
});


// ===============================
// Start Server
// ===============================

const startServer = async () => {

    try {

        await testConnection();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {

        console.error('Server startup failed:', error.message);

        process.exit(1);

    }

};

startServer();
