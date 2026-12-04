const { db } = require('../config/db');

const getAboutContent = (req, res) => {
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

    db.query(contentSql, (contentError, contentResults) => {
        if (contentError) {
            console.error('About Content Error:', contentError);

            return res.status(500).json({
                success: false,
                message: 'Failed to fetch About content'
            });
        }

        db.query(sectionsSql, (sectionsError, sectionsResults) => {
            if (sectionsError) {
                console.error('About Sections Error:', sectionsError);

                return res.status(500).json({
                    success: false,
                    message: 'Failed to fetch About sections'
                });
            }

            return res.status(200).json({
                success: true,
                content: contentResults[0] || null,
                sections: sectionsResults
            });
        });
    });
};

module.exports = { getAboutContent };
