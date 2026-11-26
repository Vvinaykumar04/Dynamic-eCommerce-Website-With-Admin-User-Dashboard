const express = require('express');
const router  = express.Router();

const {signup, login, getPRofile } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

// Signup API
router.post('/signup', signup);

// Login API
router.post('/login', login);

// Gat Profile API
router.get('/getPRofile', authMiddleware, getPRofile);

module.exports = router;