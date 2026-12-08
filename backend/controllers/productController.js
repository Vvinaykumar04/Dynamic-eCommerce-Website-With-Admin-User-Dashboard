
const { db } = require('../config/db');

// Get All Products
const getProducts = async (req, res) => {

    try {

        const sql = `
            SELECT
                p.id,
                p.name,
                p.slug,
                p.description,
                p.image,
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

        console.error('Products Fetch Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch products'
        });

    }
};



// Get Single Product By ID
const getProductById = async (req, res) => {

    try {

        const { id } = req.params;

        // Validate product ID
        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid product ID'
            });
        }

        // Step 1: Fetch product details
        const productSql = `
            SELECT
                p.id,
                p.name,
                p.slug,
                p.attributes,
                p.description,
                p.image,
                p.price,
                p.discount_price,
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

        // Product not found
        if (products.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        const product = products[0];

        // Step 2: Fetch all images of this product
        const imageSql = `
            SELECT
                id,
                product_id,
                image,
                is_primary,
                sort_order
            FROM product_images
            WHERE product_id = ?
            ORDER BY is_primary DESC, sort_order ASC, id ASC
        `;

        const [images] = await db.query(imageSql, [id]);

        // Step 3: Attach images to product
        product.images = images;

        // Step 4: Return response
        return res.status(200).json({
            success: true,
            product
        });

    } catch (error) {

        console.error('Single Product Fetch Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch product'
        });

    }
};



module.exports = {
    getProducts,
    getProductById
};
