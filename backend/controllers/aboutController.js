
const { db } = require('../config/db');

// Get About Page Content
const getAboutContent = async (req, res) => {
    try {

        const contentSql = `
            SELECT *
            FROM about_content
            ORDER BY id DESC
            LIMIT 1
        `;

        const sectionsSql = `
            SELECT *
            FROM about_sections
            WHERE status = 'active'
            ORDER BY sort_order ASC
        `;

        // Execute both queries in parallel
        const [contentResult, sectionsResult] = await Promise.all([
            db.query(contentSql),
            db.query(sectionsSql)
        ]);

        const [contentResults] = contentResult;
        const [sectionsResults] = sectionsResult;

        return res.status(200).json({
            success: true,
            content: contentResults[0] || null,
            sections: sectionsResults
        });

    } catch (error) {

        console.error('About Page Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch About content'
        });

    }
};

module.exports = { getAboutContent };
