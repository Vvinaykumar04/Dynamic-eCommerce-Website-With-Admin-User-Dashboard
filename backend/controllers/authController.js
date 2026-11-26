const db     = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');


// Signup API
const signup = (req, res) => {
    res.json({
        message: 'Signup API working'
    });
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