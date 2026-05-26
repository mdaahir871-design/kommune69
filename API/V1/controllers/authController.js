const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { pool } = require('../data/db');

exports.registrer = async (req, res) => {

    try {

        const {
            brukernavn,
            passord,
            role,
            department
        } = req.body;

        const hashedPassword = await bcrypt.hash(passord, 10);

        await pool.query(
            `
            INSERT INTO users (
                brukernavn,
                passord,
                role,
                department
            )
            VALUES (?, ?, ?, ?)
            `,
            [
                brukernavn,
                hashedPassword,
                role,
                department
            ]
        );

        res.status(201).json({
            message: 'Bruker registrert'
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: 'Serverfeil'
        });

    }

};