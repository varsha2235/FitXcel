const express = require('express');
const auth = require('../middleware/auth');
const { getRecommendation, chat } = require('../controllers/ai');

const router = express.Router();

router.get('/recommend/:userId', auth, getRecommendation);
router.post('/chat', auth, chat);

module.exports = router;
