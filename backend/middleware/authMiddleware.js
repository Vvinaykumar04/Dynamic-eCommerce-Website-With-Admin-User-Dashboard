const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
    try {
        // 1. Get Authorization header
        const authHeader = req.headers.authorization;

        // Check if token exists
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Access denied. Token required.'
            });
        }
        next();
    } catch (error) {

    }
    
};

module.exports = authMiddleware;
