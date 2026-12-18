
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const productDir = path.join(__dirname, "../uploads/products");
const variationDir = path.join(__dirname, "../uploads/variations");

// Create upload directories
[productDir, variationDir].forEach((dir) => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const field = file.fieldname;

        if (
            field === "product_images" ||
            field === "main_image"
        ) {
            return cb(null, productDir);
        }

        if (
            field.startsWith("color_images_") ||
            field.startsWith("variation_images_")
        ) {
            return cb(null, variationDir);
        }

        return cb(new Error(`Invalid image field: ${field}`));
    },

    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();

        const filename =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1e9) +
            ext;

        cb(null, filename);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (allowedTypes.includes(file.mimetype)) {
        return cb(null, true);
    }

    cb(new Error("Only JPG, PNG and WEBP images are allowed"));
};

const productUpload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 30
    }
});

module.exports = productUpload;
