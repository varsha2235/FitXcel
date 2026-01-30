const { validationResult } = require('express-validator');
const User = require('../models/User');

exports.saveAssessment = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { age, gender, height, weight, fitnessGoal, activityLevel, dietPreference, targetBodyArea } = req.body;

  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Normalize gender to capitalized format
    const normalizedGender = gender ? gender.charAt(0).toUpperCase() + gender.slice(1) : '';
    
    // Normalize fitnessGoal to capitalized format
    let normalizedGoal = '';
    if (fitnessGoal === 'lose_weight') normalizedGoal = 'Lose';
    else if (fitnessGoal === 'build_muscle') normalizedGoal = 'Gain';
    else if (fitnessGoal === 'maintain') normalizedGoal = 'Maintain';

    // Save assessment data to nested assessment object (for AI recommendations)
    user.assessment = { age, gender, height, weight, fitnessGoal, activityLevel, dietPreference, targetBodyArea };
    
    // Also save top-level profile fields for Profile page display (with normalized values)
    user.age = age;
    user.gender = normalizedGender;
    user.height = height;
    user.weight = weight;
    user.fitnessGoal = normalizedGoal;
    
    user.assessmentTaken = true;
    await user.save();

    res.json({ message: 'Assessment saved successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
