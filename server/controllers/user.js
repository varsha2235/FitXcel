const User = require('../models/User');

// Get current user profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      age: user.age,
      gender: user.gender,
      height: user.height,
      weight: user.weight,
      fitnessGoal: user.fitnessGoal,
      avatarUrl: user.avatarUrl,
      subscriptionPlan: user.subscriptionPlan,
      subscriptionStart: user.subscriptionStart,
      subscriptionEnd: user.subscriptionEnd,
      streak: user.streak,
      createdAt: user.createdAt,
      lastLogin: user.lastLogin,
      role: user.role
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Error fetching profile' });
  }
};

// Update user profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, age, gender, height, weight, fitnessGoal } = req.body;

    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update fields
    if (name) user.name = name;
    if (age) user.age = age;
    if (gender) user.gender = gender;
    if (height) user.height = height;
    if (weight) user.weight = weight;
    if (fitnessGoal) user.fitnessGoal = fitnessGoal;

    await user.save();

    res.json({
      message: 'Profile updated successfully',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        gender: user.gender,
        height: user.height,
        weight: user.weight,
        fitnessGoal: user.fitnessGoal,
        avatarUrl: user.avatarUrl,
        subscriptionPlan: user.subscriptionPlan,
        streak: user.streak,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Error updating profile' });
  }
};

// Like/Unlike a video
exports.toggleLikeVideo = async (req, res) => {
  try {
    const { videoId } = req.body;

    if (!videoId) {
      return res.status(400).json({ message: 'Video ID is required' });
    }

    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if video is already liked
    const isLiked = user.likedVideos.includes(videoId);

    if (isLiked) {
      // Unlike
      user.likedVideos = user.likedVideos.filter(id => id !== videoId);
    } else {
      // Like
      user.likedVideos.push(videoId);
    }

    await user.save();

    res.json({
      message: isLiked ? 'Video unliked' : 'Video liked',
      liked: !isLiked,
      likedCount: user.likedVideos.length
    });
  } catch (error) {
    console.error('Toggle like error:', error);
    res.status(500).json({ message: 'Error updating like status' });
  }
};

// Get liked videos
exports.getLikedVideos = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      likedVideos: user.likedVideos || [],
      count: (user.likedVideos || []).length
    });
  } catch (error) {
    console.error('Get liked videos error:', error);
    res.status(500).json({ message: 'Error fetching liked videos' });
  }
};

// Get user stats (for dashboard)
exports.getUserStats = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      totalWorkouts: user.streak || 0,
      totalLikedVideos: (user.likedVideos || []).length,
      contactMessagesSent: user.contactMessages || 0,
      subscriptionPlan: user.subscriptionPlan,
      streak: user.streak
    });
  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({ message: 'Error fetching user stats' });
  }
};

// Upload avatar
exports.uploadAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Create a base64 data URL for the avatar
    // In production, you'd save to cloud storage (AWS S3, Azure Blob, etc.)
    const avatarData = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
    user.avatarUrl = avatarData;

    await user.save();

    res.json({
      message: 'Avatar uploaded successfully',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        avatarUrl: user.avatarUrl,
        age: user.age,
        gender: user.gender,
        height: user.height,
        weight: user.weight,
        fitnessGoal: user.fitnessGoal,
        subscriptionPlan: user.subscriptionPlan,
        streak: user.streak,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Avatar upload error:', error);
    res.status(500).json({ message: 'Error uploading avatar' });
  }
};
