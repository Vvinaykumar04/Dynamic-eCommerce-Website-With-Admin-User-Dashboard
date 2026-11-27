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
        
        // 5. Attach user information to request
        req.user = decoded;

        // 6. Allow next middleware or controller
        next();
    } catch (error) {

    }
    
};

module.exports = authMiddleware;
