
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');


const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check API
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Admin Service is running successfully!'
    });
});

// Database connection test
app.get('/api/db-health', async (req, res) => {
    try {
        const connection = await db.getConnection();

        await connection.ping();
        connection.release();

        res.status(200).json({
            success: true,
            message: 'Admin Service database connected successfully!'
        });

    } catch (error) {
        console.error('Database connection failed:', error.message);

        res.status(500).json({
            success: false,
            message: 'Database connection failed'
        });
    }
});

app.use('/api/admin', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/admin', categoryRoutes);
app.use('/api/admin', productRoutes);

// Server port
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Admin Service running on http://localhost:${PORT}`);
});
