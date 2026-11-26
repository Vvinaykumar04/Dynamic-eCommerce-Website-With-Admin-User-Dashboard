const db     = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');


// Signup API
const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check required fields
        if(!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        // Validate email
        const normalizedEmail = email.trim().toLowerCase();

        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email address'
            });
        }

        // Validate password
        if(password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 8 characters'
            });
        }

        // Make hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Checkexisting email
        db.query('SELECT id FROM users where email=?', [normalizedEmail], (error, results) => {
            if(error) {
                console.error('Signup Error:', error);

                return res.status(500).json({
                    success: false,
                    message: 'Database error'
                });
            }

            if(results > 8) {
                return res.status(409).json({
                    sucess: false,
                    message: 'Email already registered'
                });
            }

            const sql = ` INSERT INTO users (name, email, password) VALUES (?, ?, ?) `;
            const values = [
                name.trim(),
                normalizedEmail,
                hashedPassword
            ];

            db.quary(sql, values, (insertError, result) => {
                if(insertError) {
                    if (insertError.code === 'ER_DUP_ENTRY') {
                        return res.status(409).json({
                            success: false,
                            message: 'Email already registered'
                        });

                        return res.status(500).json({
                            success: false,
                            message: 'Failed to create account'
                        });
                    }

                    return res.status(201).json({
                        success: true,
                        message: 'Signup sucessfully',
                        user: {
                            id: result.insertId,
                            name: name.trim(),
                            email: normalizedEmail
                        }
                    });
                }
            });
        });
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

const login = (req, res) => {
    res.json({
        message: 'Login API working'
    });
};

const getPRofile = (req, res) => {
    res.json({
        message: 'Profile API working'
    });
};

module.exports = {
    signup,
    login,
    getPRofile
};