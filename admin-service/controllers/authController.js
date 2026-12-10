const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const login = async (req, res) => {
    try{
        const {email, password} = req.body;

        // Validate input
        if(!email || !password) {
            return res.status(500).json({
                success: false,
                message: 'Email and password are required.' 
            })
        }

        // Find admin account
        const [admins] = await db.execute(
            `SELECT id, name, email, password, role, status
             FROM admin_users
             WHERE email = ?
             LIMIT 1`,
            [email]
        );

        if (admins.length === 0){
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            })
        }

        const admin = admins[0];

        if (admin.status !== 'active') {
            return res.status(403).json({
                success: false,
                message: 'Your account is inactive.'
            })
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, admin.password);

        if(!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        // Generate JWT
        const token = jwt.sign(
            { 
                id: admin.id,
                email: admin.email,
                role: admin.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1h'
            }
        );

        await db.execute('UPDATE admin_users SET last_login = now() where id = ?', [admin.id]);

        return res.status(201).json({
            success: true,
            message: 'Login successful.',
            token,
            admin: {
                id: admin.id,
                name: admin.name,
                email: admin.email,
                role: admin.role
            }
        });
    } catch (error) {
        console.error('Admin login error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};

module.exports = { login };