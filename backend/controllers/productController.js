
const { db } = require('../config/db');

// =====================================
// GET ALL PRODUCTS
// =====================================

const getProducts = async (req, res) => {
    try {
        const sql = `
            SELECT
                p.id,
                p.name,
                p.slug,
                p.description,

                (
                    SELECT pi.image
                    FROM product_images pi
                    WHERE pi.product_id = p.id
                    ORDER BY pi.is_primary DESC, pi.sort_order ASC, pi.id ASC
                    LIMIT 1
                ) AS image,

                p.price,
                p.discount_price,
                c.id AS category_id,
                c.name AS category_name

            FROM products p

            INNER JOIN categories c
                ON p.category_id = c.id

            WHERE p.status = 'active'
                AND c.status = 'active'

            ORDER BY p.created_at DESC
        `;

        const [results] = await db.query(sql);

        return res.status(200).json({
            success: true,
            total: results.length,
            products: results
        });

    } catch (error) {
        console.error('Get Products Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch products'
        });
    }
};

// =====================================
// GET SINGLE PRODUCT BY ID
// =====================================

const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid product ID'
            });
        }

        // Fetch product details
        const productSql = `
            SELECT
                p.id,
                p.name,
                p.slug,
                p.attributes,
                p.description,
                p.price,
                p.discount_price,
                p.has_variants,
                p.variation_type,

                c.id AS category_id,
                c.name AS category_name

            FROM products p

            INNER JOIN categories c
                ON p.category_id = c.id

            WHERE p.id = ?
              AND p.status = 'active'
              AND c.status = 'active'

            LIMIT 1
        `;

        const [products] = await db.query(productSql, [id]);

        if (products.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        const product = products[0];

        // Parse attributes JSON if returned as string
        if (typeof product.attributes === 'string') {
            try {
                product.attributes = JSON.parse(product.attributes);
            } catch (error) {
                console.error('Product attributes JSON error:', error);
                product.attributes = {};
            }
        }

        // Fetch only actual product images
        const imageSql = `
            SELECT
                id,
                product_id,
                image,
                is_primary,
                sort_order

            FROM product_images

            WHERE product_id = ?

            ORDER BY
                is_primary DESC,
                sort_order ASC,
                id ASC
        `;

        const [images] = await db.query(imageSql, [id]);

        product.images = images;

        // Return product
        return res.status(200).json({
            success: true,
            product
        });

    } catch (error) {
        console.error('Single Product Fetch Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch product',
            error: process.env.NODE_ENV === 'production'
                ? undefined
                : error.message
        });
    }
};


module.exports = {
    getProducts,
    getProductById
};
