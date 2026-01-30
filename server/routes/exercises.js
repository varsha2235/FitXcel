const express = require('express');
const router = express.Router();
const exerciseController = require('../controllers/exerciseController');

router.get('/youtube', exerciseController.getExerciseVideos);
router.get('/', exerciseController.getExercises);
router.get('/media-check', exerciseController.runMediaSanityCheck);

module.exports = router;
