const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const { saveAssessment } = require('../controllers/assessment');

const router = express.Router();

router.post('/', auth, [
  body('age').isInt({ min: 1 }).withMessage('Valid age is required'),
  body('gender').isIn(['male', 'female', 'other']).withMessage('Valid gender is required'),
  body('height').isFloat({ min: 1 }).withMessage('Valid height is required'),
  body('weight').isFloat({ min: 1 }).withMessage('Valid weight is required'),
  body('fitnessGoal').isIn(['lose_weight', 'build_muscle', 'maintain']).withMessage('Valid fitness goal is required'),
  body('activityLevel').isIn(['low', 'moderate', 'high']).withMessage('Valid activity level is required'),
  body('dietPreference').isIn(['veg', 'non_veg', 'vegan']).withMessage('Valid diet preference is required')
], saveAssessment);

module.exports = router;
