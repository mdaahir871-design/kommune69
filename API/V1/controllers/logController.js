const { pool } = require('../data/db');

exports.getLogs = async (req, res) => {

    try {

        const [rows] = await pool.query(
            `SELECT * FROM logs ORDER BY created_at DESC`
        );

        res.json(rows);

    } catch (error) {

        res.status(500).json({
            message: 'Serverfeil'
        });
    }
};