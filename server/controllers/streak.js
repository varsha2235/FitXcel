const User = require('../models/User');

exports.getStreak = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ streak: user.streak });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
