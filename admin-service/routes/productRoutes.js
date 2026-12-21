
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const productUpload = require("../middleware/productUpload");


const { getAttributes, addProduct, getProducts } = require("../controllers/productController");

router.get( "/getattributes", authMiddleware, getAttributes );

router.get( "/products", getProducts);

router.post( "/addproduct", authMiddleware, productUpload.any(), addProduct );

module.exports = router;
