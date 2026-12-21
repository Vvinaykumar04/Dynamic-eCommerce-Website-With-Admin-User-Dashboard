
const db = require("../config/db");
const fs = require("fs");
const path = require("path");

// ------------------------------------
// HELPERS
// ------------------------------------

const parseJSON = (value, fallback = []) => {
    if (!value) return fallback;

    if (typeof value === "object") {
        return value;
    }

    try {
        return JSON.parse(value);
    } catch (error) {
        return fallback;
    }
};

const isTrue = (value) => {
    return value === true || value === 1 || value === "1" || value === "true";
};

const getFilePath = (file) => {
    if (!file) return null;

    // Store path relative to the public uploads directory
    const folder = path.basename(path.dirname(file.path));
    return `/uploads/${folder}/${file.filename}`;
};

const getFilesByField = (files, fieldName) => {
    return (files || []).filter((file) => file.fieldname === fieldName);
};

const getAttributeValueId = async (
    connection,
    attributeName,
    attributeValue
) => {
    if (!attributeName || !attributeValue) return null;

    const [rows] = await connection.execute(
        `SELECT av.id
         FROM attributes a
         INNER JOIN attribute_values av
             ON av.attribute_id = a.id
         WHERE LOWER(a.name) = LOWER(?)
           AND LOWER(av.value) = LOWER(?)
           AND a.status = 1
           AND av.status = 1
         LIMIT 1`,
        [String(attributeName).trim(), String(attributeValue).trim()]
    );

    return rows.length ? rows[0].id : null;
};

// ------------------------------------
// GET ATTRIBUTES WITH VALUES
// GET /api/admin/getattributes
// ------------------------------------

const getAttributes = async (req, res) => {
    try {
        const [attributes] = await db.execute(
            `SELECT
                a.id,
                a.name,
                av.id AS value_id,
                av.value
             FROM attributes a
             LEFT JOIN attribute_values av
                ON av.attribute_id = a.id
                AND av.status = 1
             WHERE a.status = 1
             ORDER BY a.id, av.id`
        );

        const result = [];

        for (const row of attributes) {
            let attribute = result.find(
                (item) => item.id === row.id
            );

            if (!attribute) {
                attribute = {
                    id: row.id,
                    name: row.name,
                    values: []
                };

                result.push(attribute);
            }

            if (row.value_id) {
                attribute.values.push({
                    id: row.value_id,
                    value: row.value
                });
            }
        }

        return res.status(200).json({
            success: true,
            attributes: result
        });

    } catch (error) {
        console.error("Get Attributes Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch attributes"
        });
    }
};

// ------------------------------------
// ADD PRODUCT
// POST /api/admin/addproduct
// ------------------------------------

const addProduct = async (req, res) => {
    let connection;
    let transactionStarted = false;

    try {
        connection = await db.getConnection();

        const files = req.files || [];

        // ------------------------------------
        // BASIC PRODUCT DATA
        // ------------------------------------

        const {
            name,
            slug,
            category_id,
            description,
            status,
            is_featured,
            has_variants,
            variation_type,
            price,
            discount_price,
            stock_quantity
        } = req.body;

        if (!name || !slug || !category_id || !description) {
            return res.status(400).json({
                success: false,
                message: "Name, slug, category and description are required"
            });
        }

        const hasVariants = isTrue(has_variants);

        const productAttributes = parseJSON(
            req.body.attributes,
            {}
        );

        const productImageUrls = parseJSON(
            req.body.product_image_urls,
            []
        );

        const variations = parseJSON(
            req.body.variations,
            []
        );

        if (hasVariants && (!Array.isArray(variations) || variations.length === 0)) {
            return res.status(400).json({
                success: false,
                message: "Please add at least one product variation"
            });
        }

        if (!hasVariants && (price === undefined || price === "")) {
            return res.status(400).json({
                success: false,
                message: "Product price is required"
            });
        }

        // ------------------------------------
        // PRODUCT IMAGES
        // ------------------------------------

        const mainImageFile = getFilesByField(
            files,
            "main_image"
        )[0];

        const productImageFiles = getFilesByField(
            files,
            "product_images"
        );

        const mainImage = mainImageFile
            ? getFilePath(mainImageFile)
            : productImageFiles.length
                ? getFilePath(productImageFiles[0])
                : null;

        // ------------------------------------
        // VARIABLE PRODUCT PARENT PRICE
        // products.price IS NOT NULL
        // ------------------------------------

        let parentPrice = price || 0;
        let parentDiscountPrice = discount_price || null;
        let parentStock = stock_quantity || 0;

        if (hasVariants && variations.length > 0) {
            parentPrice = variations[0].price || 0;
            parentDiscountPrice =
                variations[0].discount_price || null;

            parentStock = variations.reduce(
                (total, variation) =>
                    total + Number(variation.stock_quantity || 0),
                0
            );
        }

        // ------------------------------------
        // START TRANSACTION
        // ------------------------------------

        await connection.beginTransaction();
        transactionStarted = true;

        // ------------------------------------
        // INSERT PRODUCT
        // ------------------------------------

        const [productResult] = await connection.execute(
            `INSERT INTO products
            (
                category_id,
                name,
                slug,
                description,
                image,
                price,
                discount_price,
                status,
                is_featured,
                attributes,
                has_variants,
                stock_quantity,
                variation_type
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                category_id,
                name,
                slug,
                description,
                mainImage,
                parentPrice,
                parentDiscountPrice,
                status === "inactive" ? "inactive" : "active",
                isTrue(is_featured) ? 1 : 0,
                JSON.stringify(productAttributes),
                hasVariants ? 1 : 0,
                parentStock,
                hasVariants ? (variation_type || null) : null
            ]
        );

        const productId = productResult.insertId;

        // ------------------------------------
        // INSERT PRODUCT IMAGES
        // ------------------------------------

        const allProductImages = [];

        // Main image first
        if (mainImage) {
            allProductImages.push(mainImage);
        }

        // Other local product images
        productImageFiles.forEach((file) => {
            const imagePath = getFilePath(file);

            if (imagePath && !allProductImages.includes(imagePath)) {
                allProductImages.push(imagePath);
            }
        });

        // Product image URLs
        if (Array.isArray(productImageUrls)) {
            productImageUrls.forEach((url) => {
                if (
                    typeof url === "string" &&
                    url.trim() &&
                    !allProductImages.includes(url.trim())
                ) {
                    allProductImages.push(url.trim());
                }
            });
        }

        for (let i = 0; i < allProductImages.length; i++) {
            await connection.execute(
                `INSERT INTO product_images
                (product_id, image, is_primary, sort_order)
                VALUES (?, ?, ?, ?)`,
                [
                    productId,
                    allProductImages[i],
                    i === 0 ? 1 : 0,
                    i
                ]
            );
        }

        // ------------------------------------
        // SIMPLE PRODUCT COMPLETE
        // ------------------------------------

        if (!hasVariants) {
            await connection.commit();
            transactionStarted = false;

            return res.status(201).json({
                success: true,
                message: "Product added successfully",
                product_id: productId
            });
        }

        // ------------------------------------
        // VARIABLE PRODUCT
        // ------------------------------------

        for (let index = 0; index < variations.length; index++) {
            const variation = variations[index];

            // ------------------------------------
            // INSERT VARIANT
            // ------------------------------------

            const [variantResult] = await connection.execute(
                `INSERT INTO product_variants
                (
                    product_id,
                    price,
                    discount_price,
                    stock_quantity,
                    status
                )
                VALUES (?, ?, ?, ?, ?)`,
                [
                    productId,
                    variation.price || 0,
                    variation.discount_price || null,
                    variation.stock_quantity || 0,
                    "active"
                ]
            );

            const variantId = variantResult.insertId;

            // ------------------------------------
            // VARIANT ATTRIBUTES
            // ------------------------------------

            const variantAttributes = {
                ...(variation.attributes || {})
            };

            // Support Color and Size fields separately
            if (variation.color) {
                variantAttributes.Color = variation.color;
            }

            if (variation.size) {
                variantAttributes.Size = variation.size;
            }

            for (const [attributeName, attributeValue] of Object.entries(
                variantAttributes
            )) {
                if (!attributeValue) continue;

                const values = Array.isArray(attributeValue)
                    ? attributeValue
                    : [attributeValue];

                for (const value of values) {
                    const attributeValueId = await getAttributeValueId(
                        connection,
                        attributeName,
                        value
                    );

                    if (!attributeValueId) {
                        console.warn(
                            `Attribute value not found: ${attributeName} = ${value}`
                        );
                        continue;
                    }

                    const [attributeRows] = await connection.execute(
                        `SELECT id
                         FROM attributes
                         WHERE LOWER(name) = LOWER(?)
                         LIMIT 1`,
                        [attributeName]
                    );

                    if (!attributeRows.length) continue;

                    await connection.execute(
                        `INSERT INTO variant_attribute_values
                        (
                            variant_id,
                            attribute_id,
                            attribute_value_id
                        )
                        VALUES (?, ?, ?)`,
                        [
                            variantId,
                            attributeRows[0].id,
                            attributeValueId
                        ]
                    );
                }
            }

            // ------------------------------------
            // VARIANT IMAGES
            // ------------------------------------

            const variationImages = [];

            // Images shared by a color group
            if (
                variation.image_group_index !== undefined &&
                variation.image_group_index !== null
            ) {
                const groupFiles = getFilesByField(
                    files,
                    `color_images_${variation.image_group_index}`
                );

                groupFiles.forEach((file) => {
                    const imagePath = getFilePath(file);

                    if (imagePath) {
                        variationImages.push(imagePath);
                    }
                });
            }

            // Images uploaded specifically for this variation
            const individualFiles = getFilesByField(
                files,
                `variation_images_${index}`
            );

            individualFiles.forEach((file) => {
                const imagePath = getFilePath(file);

                if (imagePath) {
                    variationImages.push(imagePath);
                }
            });

            // URLs supplied for this variation
            if (Array.isArray(variation.imageUrls)) {
                variation.imageUrls.forEach((url) => {
                    if (typeof url === "string" && url.trim()) {
                        variationImages.push(url.trim());
                    }
                });
            }

            // Also support a variation.images URL array
            if (Array.isArray(variation.images)) {
                variation.images.forEach((url) => {
                    if (typeof url === "string" && url.trim()) {
                        variationImages.push(url.trim());
                    }
                });
            }

            // Remove duplicate image paths
            const uniqueVariationImages = [
                ...new Set(variationImages)
            ];

            for (
                let imageIndex = 0;
                imageIndex < uniqueVariationImages.length;
                imageIndex++
            ) {
                await connection.execute(
                    `INSERT INTO variant_images
                    (
                        variant_id,
                        image,
                        is_primary,
                        sort_order
                    )
                    VALUES (?, ?, ?, ?)`,
                    [
                        variantId,
                        uniqueVariationImages[imageIndex],
                        imageIndex === 0 ? 1 : 0,
                        imageIndex
                    ]
                );
            }
        }

        // ------------------------------------
        // COMMIT
        // ------------------------------------

        await connection.commit();
        transactionStarted = false;

        return res.status(201).json({
            success: true,
            message: "Product and variations added successfully",
            product_id: productId
        });

    } catch (error) {
        console.error("Add Product Error:", error);

        if (connection && transactionStarted) {
            await connection.rollback();
        }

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

// GET PRODUCTS

const getProducts = async (req, res) => {
    try {
        // ------------------------------------
        // FETCH PRODUCTS + CATEGORY
        // ------------------------------------

        const [products] = await db.execute(
            `SELECT
                p.id,
                p.name,
                p.slug,
                p.category_id,
                c.name AS category,
                p.description,
                p.image,
                p.price,
                p.discount_price,
                p.status,
                p.is_featured,
                p.attributes,
                p.has_variants,
                p.stock_quantity,
                p.variation_type,
                p.created_at,
                p.updated_at
            FROM products p
            LEFT JOIN categories c
                ON c.id = p.category_id
            ORDER BY p.id DESC`
        );

        // ------------------------------------
        // FETCH PRODUCT IMAGES
        // ------------------------------------

        const [productImages] = await db.execute(
            `SELECT
                id,
                product_id,
                image,
                is_primary,
                sort_order
            FROM product_images
            ORDER BY product_id, sort_order`
        );

        // ------------------------------------
        // FETCH PRODUCT VARIANTS
        // ------------------------------------

        const [variants] = await db.execute(
            `SELECT
                pv.id,
                pv.product_id,
                pv.price,
                pv.discount_price,
                pv.stock_quantity,
                pv.status
            FROM product_variants pv
            ORDER BY pv.product_id, pv.id`
        );

        // ------------------------------------
        // FETCH VARIANT ATTRIBUTES
        // ------------------------------------

        const [variantAttributes] = await db.execute(
            `SELECT
                vav.variant_id,
                a.id AS attribute_id,
                a.name AS attribute_name,
                av.id AS attribute_value_id,
                av.value AS attribute_value
            FROM variant_attribute_values vav
            INNER JOIN attributes a
                ON a.id = vav.attribute_id
            INNER JOIN attribute_values av
                ON av.id = vav.attribute_value_id
            ORDER BY vav.variant_id, a.id`
        );

        // ------------------------------------
        // FETCH VARIANT IMAGES
        // ------------------------------------

        const [variantImages] = await db.execute(
            `SELECT
                vi.id,
                vi.variant_id,
                vi.image,
                vi.is_primary,
                vi.sort_order
            FROM variant_images vi
            ORDER BY vi.variant_id, vi.sort_order`
        );

        // ------------------------------------
        // MAP PRODUCT IMAGES
        // ------------------------------------

        const productImageMap = {};

        productImages.forEach((image) => {
            if (!productImageMap[image.product_id]) {
                productImageMap[image.product_id] = [];
            }

            productImageMap[image.product_id].push(image);
        });

        // ------------------------------------
        // MAP VARIANT ATTRIBUTES
        // ------------------------------------

        const variantAttributeMap = {};

        variantAttributes.forEach((attribute) => {
            if (!variantAttributeMap[attribute.variant_id]) {
                variantAttributeMap[attribute.variant_id] = {};
            }

            variantAttributeMap[attribute.variant_id][
                attribute.attribute_name
            ] = {
                id: attribute.attribute_value_id,
                value: attribute.attribute_value
            };
        });

        // ------------------------------------
        // MAP VARIANT IMAGES
        // ------------------------------------

        const variantImageMap = {};

        variantImages.forEach((image) => {
            if (!variantImageMap[image.variant_id]) {
                variantImageMap[image.variant_id] = [];
            }

            variantImageMap[image.variant_id].push(image);
        });

        // ------------------------------------
        // MAP VARIANTS TO PRODUCTS
        // ------------------------------------

        const variantMap = {};

        variants.forEach((variant) => {
            if (!variantMap[variant.product_id]) {
                variantMap[variant.product_id] = [];
            }

            variantMap[variant.product_id].push({
                id: variant.id,
                price: Number(variant.price),
                discount_price: variant.discount_price
                    ? Number(variant.discount_price)
                    : null,
                stock_quantity: Number(variant.stock_quantity),
                status: variant.status,
                attributes: variantAttributeMap[variant.id] || {},
                images: variantImageMap[variant.id] || []
            });
        });

        // ------------------------------------
        // FINAL PRODUCT RESPONSE
        // ------------------------------------

        const result = products.map((product) => ({
            ...product,

            price: Number(product.price),

            discount_price: product.discount_price
                ? Number(product.discount_price)
                : null,

            stock_quantity: Number(product.stock_quantity),

            is_featured: Boolean(product.is_featured),

            has_variants: Boolean(product.has_variants),

            attributes: parseJSON(product.attributes, {}),

            images: productImageMap[product.id] || [],

            variants: variantMap[product.id] || []
        }));

        return res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            total: result.length,
            products: result
        });

    } catch (error) {
        console.error("Get Products Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch products",
            error: error.message
        });
    }
};



module.exports = {
    getAttributes,
    addProduct,
    getProducts
};
