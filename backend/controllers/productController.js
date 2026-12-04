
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

        // Execute database query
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

module.exports = {
    getProducts
};
