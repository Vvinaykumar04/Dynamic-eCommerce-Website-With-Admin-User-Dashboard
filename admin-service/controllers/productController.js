const db = require('../config/db');

// GET ATTRIBUTES WITH VALUES
const getAttributes = async (req, res) => {
    try {
        const [attributes] = await db.query(`
            SELECT
                a.id AS attribute_id,
                a.name AS attribute_name,
                av.id AS value_id,
                av.value AS attribute_value FROM attributes a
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
        return res.status(500).json({
            success: false,
            message: "Failed to fetch attributes"
        })
    }

};

module.exports = {
    getAttributes
};