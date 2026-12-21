const db = require('../config/db');

const getCategories = async (req, res) => {
    try {
        const [categories] = await db.query("SELECT id, name, slug FROM categories WHERE status = 'active' ORDER BY name ASC");

        return res.status(200).json({
            success: true,
            message: "Categories fetched successfully",
            categories
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch categories"
        });
    }
}



module.exports = { getCategories }