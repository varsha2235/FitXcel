const express = require('express');
const { sendMessage, getHistory } = require('../controllers/chat');

const router = express.Router();

// Remove auth middleware for testing beginner chatbot
router.post('/send', sendMessage);
router.get('/history/:userId', getHistory);

module.exports = router;
