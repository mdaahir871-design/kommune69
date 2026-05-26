const express = require('express');
const router = express.Router();

const {
    registrer,
    loggInn
} = require('../controllers/authController');

router.post('/register', registrer);
router.post('/login', loggInn);

module.exports = router;