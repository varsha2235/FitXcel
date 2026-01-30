const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  verified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  streak: { type: Number, default: 0 },
  lastLogin: { type: Date },
  assessmentTaken: { type: Boolean, default: false },
  assessment: { type: Object },
  aiPlan: { type: Object },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  
  // Profile fields (Feature 1: User Profile Section)
  age: { type: Number },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  height: { type: Number }, // in cm
  weight: { type: Number }, // in kg
  fitnessGoal: { type: String, enum: ['Lose', 'Gain', 'Maintain'] },
  avatarUrl: { type: String }, // Profile photo URL
  
  // Subscription fields
  subscriptionPlan: { type: String, enum: ['Free', 'Basic', 'Premium'], default: 'Free' },
  subscriptionStart: { type: Date },
  subscriptionEnd: { type: Date },
  
  // Like/favorites (Feature 4: Like option for videos)
  likedVideos: [{ type: String }], // Array of video IDs
  
  // Contact messages sent (Feature 6: User page improvements - Quick Stats)
  contactMessages: { type: Number, default: 0 }
});

module.exports = mongoose.model('User', userSchema);
