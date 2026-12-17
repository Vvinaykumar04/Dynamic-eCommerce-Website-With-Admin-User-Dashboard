
const db = require("../config/db");
const fs = require("fs");
const path = require("path");

// ========================================
// GET ATTRIBUTES WITH VALUES
// ========================================
const getAttributes = async (req, res) => {
    try {
        const [attributes] = await db.query(`
            SELECT
                a.id AS attribute_id,
                a.name AS attribute_name,
                av.id AS value_id,
                av.value AS attribute_value
            FROM attributes a
            LEFT JOIN attribute_values av
                ON a.id = av.attribute_id
                AND av.status = 1
            WHERE a.status = 1
            ORDER BY a.name ASC, av.value ASC
        `);

        const formattedAttributes = {};

        attributes.forEach((row) => {
            if (!formattedAttributes[row.attribute_id]) {
                formattedAttributes[row.attribute_id] = {
                    id: row.attribute_id,
                    name: row.attribute_name,
                    values: []
                };
            }

            if (row.value_id !== null) {
                formattedAttributes[row.attribute_id].values.push({
                    id: row.value_id,
                    value: row.attribute_value
                });
            }
        });

        return res.status(200).json({
            success: true,
            message: "Attributes fetched successfully",
            attributes: Object.values(formattedAttributes)
        });

    } catch (error) {
        console.error("Get Attributes Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch attributes"
        });
    }
};


// ========================================
// ADD PRODUCT
// ========================================
const addProduct = async (req, res) => {
    let connection;
    let uploadedFiles = req.files || [];

    try {
        const {
            name,
            slug,
            category_id,
            description,
            price,
            variations
        } = req.body;

        // Basic validation
        if (
            !name ||
            !slug ||
            !category_id ||
            !description ||
            price === undefined ||
            price === ""
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required product fields"
            });
        }

        if (Number(price) < 0 || !Number.isFinite(Number(price))) {
            return res.status(400).json({
                success: false,
                message: "Invalid product price"
            });
        }

        // Parse variations JSON
        let variationData = [];

        if (variations) {
            try {
                variationData = JSON.parse(variations);
            } catch (error) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid variations JSON format"
                });
            }
        }

        if (!Array.isArray(variationData)) {
            return res.status(400).json({
                success: false,
                message: "Variations must be an array"
            });
        }

        // Main product image
        const mainImageFile = uploadedFiles.find(
            file => file.fieldname === "main_image"
        );

        const mainImage = mainImageFile
            ? `uploads/products/${mainImageFile.filename}`
            : null;

        connection = await db.getConnection();

        await connection.beginTransaction();

        // ========================================
        // INSERT PRODUCT
        // ========================================
        const [productResult] = await connection.query(
            `
            INSERT INTO products
            (
                category_id,
                name,
                slug,
                description,
                image,
                price
            )
            VALUES (?, ?, ?, ?, ?, ?)
            `,
            [
                category_id,
                name,
                slug,
                description,
                mainImage,
                price
            ]
        );

        const productId = productResult.insertId;

        // ========================================
        // INSERT VARIATIONS
        // ========================================
        for (let i = 0; i < variationData.length; i++) {
            const variation = variationData[i];

            const variationPrice =
                variation.price !== undefined && variation.price !== ""
                    ? variation.price
                    : price;

            const discountPrice =
                variation.discount_price !== undefined &&
                variation.discount_price !== ""
                    ? variation.discount_price
                    : null;

            const quantity =
                variation.quantity !== undefined &&
                variation.quantity !== ""
                    ? variation.quantity
                    : 0;

            const [variationResult] = await connection.query(
                `
                INSERT INTO product_variations
                (
                    product_id,
                    price,
                    discount_price,
                    stock_quantity,
                    status
                )
                VALUES (?, ?, ?, ?, 'active')
                `,
                [
                    productId,
                    variationPrice,
                    discountPrice,
                    quantity
                ]
            );

            const variationId = variationResult.insertId;

            // ========================================
            // SIZE / COLOR ATTRIBUTES
            // ========================================
            const variationAttributes = [];

            if (variation.size) {
                variationAttributes.push({
                    name: "Size",
                    value: variation.size
                });
            }

            if (variation.color) {
                variationAttributes.push({
                    name: "Color",
                    value: variation.color
                });
            }

            // Optional extra attributes JSON
            if (variation.attributes) {
                let extraAttributes = variation.attributes;

                if (typeof extraAttributes === "string") {
                    try {
                        extraAttributes = JSON.parse(extraAttributes);
                    } catch (error) {
                        extraAttributes = [];
                    }
                }

                if (Array.isArray(extraAttributes)) {
                    extraAttributes.forEach(attribute => {
                        if (attribute.name && attribute.value) {
                            variationAttributes.push({
                                name: attribute.name,
                                value: attribute.value
                            });
                        }
                    });
                }
            }

            // Save each attribute mapping
            for (const attribute of variationAttributes) {
                const [attributeRows] = await connection.query(
                    `
                    SELECT
                        a.id AS attribute_id,
                        av.id AS value_id
                    FROM attributes a
                    INNER JOIN attribute_values av
                        ON av.attribute_id = a.id
                    WHERE LOWER(a.name) = LOWER(?)
                    AND LOWER(av.value) = LOWER(?)
                    AND a.status = 1
                    AND av.status = 1
                    LIMIT 1
                    `,
                    [
                        attribute.name,
                        attribute.value
                    ]
                );

                if (attributeRows.length > 0) {
                    await connection.query(
                        `
                        INSERT INTO product_variation_attributes
                        (
                            variant_id,
                            attribute_id,
                            attribute_value_id
                        )
                        VALUES (?, ?, ?)
                        `,
                        [
                            variationId,
                            attributeRows[0].attribute_id,
                            attributeRows[0].value_id
                        ]
                    );
                }
            }

            // ========================================
            // VARIATION LOCAL IMAGES
            // ========================================
            const localImages = uploadedFiles.filter(
                file => file.fieldname === `variation_images_${i}`
            );

            let sortOrder = 0;

            for (const image of localImages) {
                const imagePath = `uploads/variations/${image.filename}`;

                await connection.query(
                    `
                    INSERT INTO product_variation_images
                    (
                        variant_id,
                        image,
                        is_primary,
                        sort_order
                    )
                    VALUES (?, ?, ?, ?)
                    `,
                    [
                        variationId,
                        imagePath,
                        sortOrder === 0 ? 1 : 0,
                        sortOrder
                    ]
                );

                sortOrder++;
            }

            // ========================================
            // VARIATION IMAGE URLS
            // ========================================
            let imageUrls = variation.imageUrls || [];

            if (typeof imageUrls === "string") {
                try {
                    imageUrls = JSON.parse(imageUrls);
                } catch (error) {
                    imageUrls = [imageUrls];
                }
            }

            if (!Array.isArray(imageUrls)) {
                imageUrls = [];
            }

            for (const imageUrl of imageUrls) {
                if (!imageUrl || typeof imageUrl !== "string") {
                    continue;
                }

                const trimmedUrl = imageUrl.trim();

                if (!trimmedUrl) {
                    continue;
                }

                // Only HTTP / HTTPS URLs are accepted
                if (!/^https?:\/\/.+/i.test(trimmedUrl)) {
                    continue;
                }

                await connection.query(
                    `
                    INSERT INTO product_variation_images
                    (
                        variant_id,
                        image,
                        is_primary,
                        sort_order
                    )
                    VALUES (?, ?, ?, ?)
                    `,
                    [
                        variationId,
                        trimmedUrl,
                        sortOrder === 0 ? 1 : 0,
                        sortOrder
                    ]
                );

                sortOrder++;
            }
        }

        await connection.commit();

        return res.status(201).json({
            success: true,
            message: "Product added successfully",
            product_id: productId
        });

    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        // Delete uploaded files if database operation fails
        uploadedFiles.forEach(file => {
            if (file.path && fs.existsSync(file.path)) {
                fs.unlinkSync(file.path);
            }
        });

        console.error("Add Product Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to add product",
            error: error.message
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
};


// ========================================
// EXPORT FUNCTIONS
// ========================================
module.exports = {
    getAttributes,
    addProduct
};
