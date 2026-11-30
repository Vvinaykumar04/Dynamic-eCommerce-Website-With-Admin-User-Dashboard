require('dotenv').config();


const express = require('express');
const corsMiddleware = require('./middleware/corsMiddleware');
const validateContact = require('./validators/contactValidator');

const productRoutes = require('./routes/productRoutes')
const aboutRoutes = require('./routes/aboutRoutes');
const authRoutes = require('./routes/authRoutes')
const homeRoutes = require('./routes/homeRoutes')

const db = require('./config/db');
const { use } = require('react');
const app = express();

app.use(corsMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


const PORT = process.env.PORT || 5000;
const secret = process.env.JWT_SECRET;


// Authentication Routes
app.use('/api/auth', authRoutes);

// Home Page API
// app.get('/api/home', (req, res) => {

//     const contentSql = `
//         SELECT title, description
//         FROM home_content
//         LIMIT 1
//     `;

//     const sectionsSql = `
//         SELECT id, title, description, link
//         FROM home_sections
//         ORDER BY sort_order ASC
//     `;

//     db.query(contentSql, (contentError, contentResults) => {

//         if (contentError) {
//             console.error('Home Content Error:', contentError);
//             return res.status(500).json({
//                 message: 'Failed to fetch home content'
//             });
//         }

//         if (contentResults.length === 0) {
//             return res.status(404).json({
//                 message: 'Home content not found'
//             });
//         }

//         db.query(sectionsSql, (sectionsError, sectionsResults) => {

//             if (sectionsError) {
//                 console.error('Home Sections Error:', sectionsError);
//                 return res.status(500).json({
//                     message: 'Failed to fetch home sections'
//                 });
//             }

//             const homeData = {
//                 title: contentResults[0].title,
//                 description: contentResults[0].description,
//                 sections: sectionsResults
//             };

//             res.json(homeData);

//         });

//     });

// });

app.use('/api/home', homeRoutes);


// Get Products
app.use('/api/products', productRoutes)


// Get About
app.use('/api/about', aboutRoutes);



// Contact Page API
app.get('/api/contact', (req,res) => {

    const contactsql = `SELECT * FROM contact_content LIMIT 1`;
    db.query(contactsql, (err, result) => {

        if (err) {
            console.error('Contact Page Error:', err);
            return res.status(500).json({
                message: 'Failed to fetch Content Page content'
            });
        }

        res.json(result);
    });

});



// Contact Form API
app.post('/api/contactMessage', validateContact, (req, res) => {
    const { name, email, phone, subject, message } = req.validatedContact
    const sql = `
        INSERT INTO contact_messages
        (name, email, phone, subject, message)
        VALUES (?, ?, ?, ?, ?)
    `
    const values = [name, email, phone, subject, message]
    
    db.query(sql, values, (error, result) => {
        if (error) {
            console.error('Contact Message Error:', error)

            return res.status(500).json({
                success: false,
                message: 'Failed to submit your message'
            })
        }

        return res.status(201).json({
            success: true,
            message: 'Your message has been submitted successfully!'
        })

    })
})



// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});