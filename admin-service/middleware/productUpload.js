
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Upload folders
const productDir = path.join(__dirname, "../uploads/products");
const variationDir = path.join(__dirname, "../uploads/variations");

// Create folders if they don't exist
if (!fs.existsSync(productDir)) {
    fs.mkdirSync(productDir, { recursive: true });
}

if (!fs.existsSync(variationDir)) {
    fs.mkdirSync(variationDir, { recursive: true });
}

// Storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        if (file.fieldname === "main_image") {
            cb(null, productDir);
        } else if (file.fieldname.startsWith("variation_images_")) {
            cb(null, variationDir);
        } else {
            cb(new Error("Invalid image field"), false);
        }
    },

    filename: (req, file, cb) => {
        const uniqueName =
            Date.now() + "-" +
            Math.round(Math.random() * 1e9) +
            path.extname(file.originalname).toLowerCase();

        cb(null, uniqueName);
    }
});

// File validation
const fileFilter = (req, file, cb) => {
    const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp"
    ];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only JPG, PNG and WEBP images are allowed"), false);
    }
};

// Multer configuration
const productUpload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 30
    }
});

module.exports = productUpload;
