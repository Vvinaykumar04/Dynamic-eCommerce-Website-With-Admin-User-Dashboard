const express = require('express');
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { getAttributes } = require("../controllers/productController");

router.get("/getattributes", authMiddleware, getAttributes);

module.exports = router;
