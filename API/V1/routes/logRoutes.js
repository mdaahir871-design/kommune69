const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth');

const {
    getLogs
} = require('../controllers/logController');

// Hent alle logger
router.get('/', auth, getLogs);

module.exports = router;