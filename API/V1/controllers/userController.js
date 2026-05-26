const { pool } = require('../data/db');

exports.getUsers = async (req, res) => {

    try {

        const [rows] = await pool.query(
            `SELECT user_id, brukernavn, role, department FROM users`
        );

        res.json(rows);

    } catch (error) {

        res.status(500).json({
            message: 'Serverfeil'
        });
    }
};