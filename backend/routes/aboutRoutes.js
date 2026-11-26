
const express = require('express');
const router = express.Router();

const { getAboutContent } = require('../controllers/aboutController');

router.get('/', getAboutContent);

module.exports = router;
