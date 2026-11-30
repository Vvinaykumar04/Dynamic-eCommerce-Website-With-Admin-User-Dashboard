const db = require('../config/db');

const getHomeData = (req, res) => {
    return res.json({
        message: "Home page content"
    })
};

module.exports = { getHomeData  }