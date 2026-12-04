const { db } = require('../config/db');


// Get Home Page Data
const getHomeData = async (req, res) => {

    try {

        const queries = {

            hero: `
                SELECT *
                FROM home_hero
                WHERE is_active = 1
                LIMIT 1
            `,

            featuredProducts: `
                SELECT 
                    p.*,
                    c.name AS category_name
                FROM products p
                LEFT JOIN categories c ON p.category_id = c.id
                WHERE p.status = 'active'
                AND p.is_featured = 1
                ORDER BY p.id DESC
            `,

            saleProducts: `
                SELECT *
                FROM products
                WHERE status = 'active'
                AND discount_price IS NOT NULL
                AND discount_price > 0
                AND discount_price < price
                ORDER BY id DESC
            `,

            editorialCards: `
                SELECT *
                FROM home_editorial_cards
                WHERE is_active = 1
                ORDER BY sort_order ASC
            `,

            benefits: `
                SELECT *
                FROM home_benefits
                WHERE is_active = 1
                ORDER BY sort_order ASC
            `,

            storyBanner: `
                SELECT *
                FROM home_story_banner
                WHERE is_active = 1
                LIMIT 1
            `

        };


        const queryNames = Object.keys(queries);


        const queryResults = await Promise.all(
            queryNames.map((key) => {

                return new Promise((resolve, reject) => {

                    db.query(queries[key], (error, results) => {

                        if (error) {
                            return reject(error);
                        }

                        resolve(results);

                    });

                });

            })
        );


        const homeData = {};

        queryNames.forEach((key, index) => {
            homeData[key] = queryResults[index];
        });


        return res.status(200).json({
            success: true,
            data: homeData
        });


    } catch (error) {

        console.error('Home Page Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch home page data'
        });

    }

};


module.exports = {
    getHomeData
};