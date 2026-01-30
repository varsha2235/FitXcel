const express = require('express');
const router = express.Router();
const youtubeController = require('../controllers/youtube');

router.get('/youtube-search', youtubeController.searchYouTube);

module.exports = router;
