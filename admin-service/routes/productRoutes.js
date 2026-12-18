
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const productUpload = require("../middleware/productUpload");

const {
    getAttributes,
    addProduct
} = require("../controllers/productController");

router.get(
    "/getattributes",
    authMiddleware,
    getAttributes
);

router.post(
    "/addproduct",
    authMiddleware,
    productUpload.any(),
    addProduct
);

module.exports = router;
