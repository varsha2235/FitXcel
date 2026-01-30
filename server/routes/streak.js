const express = require('express');
const auth = require('../middleware/auth');
const { getStreak } = require('../controllers/streak');

const router = express.Router();

router.get('/:userId', auth, getStreak);

module.exports = router;
