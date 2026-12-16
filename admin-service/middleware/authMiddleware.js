
const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    try {
        // Read Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Access denied. Authentication token required.'
            });
        }

        // Extract token
        const token = authHeader.split(' ')[1];

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Attach admin details to request
        req.admin = decoded;

        // Continue to next middleware or controller
        next();

    } catch (error) {
        console.error("JWT Error:", error.message);

        return res.status(401).json({
            success: false,
            message: 'Invalid or expired authentication token.'
        });
    }
};

module.exports = authMiddleware;
