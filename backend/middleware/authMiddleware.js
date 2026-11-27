const db     = require('../config/db');
const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
    try {
        // 1. Get Authorization header
        const authHeader = req.headers.authorization;

        // 2. Check if token exists
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Access denied. Token required.'
            });
        }

        // 3. Extract token
        const token = authHeader.split(' ')[1];

        // 4. Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 5. Check if token is blacklisted
        db.query('SELECT id FROM token_blacklist WHERE token = ?', [token], (error, results) => {
            if (error) {
                return res.status(500).json({
                    success: false,
                    message: 'Database error'
                });
            }

            // 6. Reject blacklisted token
            if (results.length > 0) {
                return res.status(401).json({
                    success: false,
                    message: 'Token has been logged out'
                });
            }

            // 7. Attach user to request
            req.user = decoded;

            // 8. Continue
            next();
        })
        
    } catch (error) {

    }    
};



module.exports = authMiddleware;
