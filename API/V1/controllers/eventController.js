const { pool } = require('../data/db');

exports.getAllEvents = async (req, res) => {

    try {

        const [rows] = await pool.query(
            `SELECT * FROM events ORDER BY created_at DESC`
        );

        res.json(rows);

    } catch (error) {

        res.status(500).json({
            message: 'Serverfeil'
        });
    }
};

exports.getCriticalEvents = async (req, res) => {

    try {

        const [rows] = await pool.query(
            `
            SELECT *
            FROM events
            WHERE severity >= 4
            ORDER BY severity DESC
            `
        );

        res.json(rows);

    } catch (error) {

        res.status(500).json({
            message: 'Serverfeil'
        });
    }
};

exports.createEvent = async (req, res) => {

    try {

        const {
            title,
            description,
            category,
            severity,
            assigned_to
        } = req.body;

        await pool.query(
            `
            INSERT INTO events (
                title,
                description,
                category,
                severity,
                assigned_to
            )
            VALUES (?, ?, ?, ?, ?)
            `,
            [
                title,
                description,
                category,
                severity,
                assigned_to
            ]
        );

        res.status(201).json({
            message: 'Hendelse opprettet'
        });

    } catch (error) {

        res.status(500).json({
            message: 'Serverfeil'
        });

    }

};