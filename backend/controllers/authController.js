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

            db.query(sql, values, (insertError, result) => {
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
            });
        });
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};


// Login API

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if(!email || !password) {
            return res.status(500).json({
                success: false,
                message: 'Email and password are required'
            });
        }

        // 2. Normalize email
        const normalizedEmail = email.trim().toLowerCase();

        // 3. Validate email format
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email address'
            });
        }

        // 4. Find user in database
        db.query(
            'SELECT id, name, email, password FROM users WHERE email = ?', [normalizedEmail], 
            async (error, results) => {
                if (error) {
                    return res.status(500).json({
                        success: false,
                        message: 'Database error'
                    });
                }

                // 5. Check if user exists
                if (results.length === 0) {
                    return res.status(401).json({
                        success: false,
                        message: 'Invalid email or password'
                    });
                }

                const user = results[0];

                // 6. Compare password with stored hash
                const passwordMatch = await bcrypt.compare(
                    password,
                    user.password
                );

                if( !passwordMatch ) {
                    return res.status(500).json({
                        success: false,
                        message: 'Invalid email or password'
                    });
                }

                // 7. Generate JWT token
                const token = jwt.sign(
                    {
                        id: user.id,
                        email: user.email
                    },
                    process.env.JWT_SECRET,
                    {
                        expiresIn:process.env.JWT_EXPIRES_IN || '1h'
                    }
                );

                // 8. Login successful
                return res.status(200).json({
                    success: true,
                    message: 'Login successful',
                    token: token,
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email
                    }
                });
            }
        );

    } catch(error) {
        console.error('Login Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};



// Profile API
const getPRofile = (req, res) => {
    const userId = req.user.id;

    db.query('SELECT id, name, email FROM users where id = ?', [userId], (error, results) => {
        if (error) {
            return res.status(500).json({
                success: false,
                message: 'Database error'
            });

            if(results.length ===0) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }
        }
        return res.status(200).json({
            success: true,
            message: 'Profile fetched successfully',
            user: results[0]
        });
    });
};

// Logout API
const logout = (req, res) => {

    console.log('Logout controller started');

    const authHeader = req.headers.authorization;
    const token = authHeader.split(' ')[1];

    console.log('Token received');

    const decoded = jwt.decode(token);

    console.log('Token decoded:', decoded);

    const expiresAt = new Date(decoded.exp * 1000)
        .toISOString()
        .slice(0, 19)
        .replace('T', ' ');

    console.log('Expiry calculated:', expiresAt);

    db.query(
        'INSERT INTO token_blacklist (token, expires_at) VALUES (?, ?)',
        [token, expiresAt],
        (error, results) => {

            console.log('Blacklist query callback executed');

            if (error) {
                console.error('Logout DB Error:', error);

                return res.status(500).json({
                    success: false,
                    message: 'Failed to logout'
                });
            }

            console.log('Token inserted successfully');

            return res.status(200).json({
                success: true,
                message: 'Logout successful'
            });
        }
    );
};

module.exports = {
    signup,
    login,
    getPRofile,
    logout
};