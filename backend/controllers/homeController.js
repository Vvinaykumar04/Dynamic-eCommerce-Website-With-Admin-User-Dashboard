
const { db } = require('../config/db');

// =====================================
// GET HOME PAGE DATA
// =====================================

const getHomeData = async (req, res) => {
    try {

        const queries = {

            // HERO BANNER
            hero: `
                SELECT *
                FROM home_hero
                WHERE is_active = 1
                LIMIT 1
            `,

            // FEATURED PRODUCTS
            featuredProducts: `
                SELECT
                    p.*,
                    c.name AS category_name,

                    COALESCE(
                        (
                            SELECT pi.image
                            FROM product_images pi
                            WHERE pi.product_id = p.id
                            ORDER BY
                                pi.is_primary DESC,
                                pi.sort_order ASC,
                                pi.id ASC
                            LIMIT 1
                        ),
                        p.image
                    ) AS display_image

                FROM products p

                LEFT JOIN categories c
                    ON p.category_id = c.id

                WHERE p.status = 'active'
                  AND p.is_featured = 1

                ORDER BY p.id DESC
            `,

            // SALE PRODUCTS
            saleProducts: `
                SELECT
                    p.*,

                    COALESCE(
                        (
                            SELECT pi.image
                            FROM product_images pi
                            WHERE pi.product_id = p.id
                            ORDER BY
                                pi.is_primary DESC,
                                pi.sort_order ASC,
                                pi.id ASC
                            LIMIT 1
                        ),
                        p.image
                    ) AS display_image

                FROM products p

                WHERE p.status = 'active'
                  AND p.discount_price IS NOT NULL
                  AND p.discount_price > 0
                  AND p.discount_price < p.price

                ORDER BY p.id DESC
            `,

            // EDITORIAL CARDS
            editorialCards: `
                SELECT *
                FROM home_editorial_cards
                WHERE is_active = 1
                ORDER BY sort_order ASC
            `,

            // BENEFITS
            benefits: `
                SELECT *
                FROM home_benefits
                WHERE is_active = 1
                ORDER BY sort_order ASC
            `,

            // BRAND STORY BANNER
            storyBanner: `
                SELECT *
                FROM home_story_banner
                WHERE is_active = 1
                LIMIT 1
            `
        };

        // Execute all queries
        const queryNames = Object.keys(queries);

        const queryResults = await Promise.all(
            queryNames.map(async (key) => {
                const [rows] = await db.query(queries[key]);
                return rows;
            })
        );

        // Prepare response
        const homeData = {};

        queryNames.forEach((key, index) => {
            homeData[key] = queryResults[index];
        });

        // Use display_image as the frontend image field
        homeData.featuredProducts = homeData.featuredProducts.map(
            product => ({
                ...product,
                image: product.display_image
            })
        );

        homeData.saleProducts = homeData.saleProducts.map(
            product => ({
                ...product,
                image: product.display_image
            })
        );

        return res.status(200).json({
            success: true,
            data: homeData
        });

    } catch (error) {

        console.error('Home Page Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch home page data',
            error: process.env.NODE_ENV === 'production'
                ? undefined
                : error.message
        });
    }
};

module.exports = {
    getHomeData
};
