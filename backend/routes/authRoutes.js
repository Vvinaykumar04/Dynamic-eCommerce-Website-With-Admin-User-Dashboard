const authMiddleware = require('../middleware/authMiddleware');
const express = require('express');
const router  = express.Router();

const {signup, login, getPRofile } = require('../controllers/authController');


// Signup API
router.post('/signup', signup);

// Login API
router.post('/login', login);

// Gat Profile API
router.get('/profile', authMiddleware, getPRofile);

module.exports = router;