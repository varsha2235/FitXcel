const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  thumbnailUrl: { type: String, required: true },
  gifUrl: { type: String },
  videoUrl: { type: String },
  instructions: { type: String, required: true },
  sets: { type: Number },
  reps: { type: Number },
  difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true },
  duration: { type: String, required: true },
  category: { type: String, enum: ['Strength', 'Cardio', 'Core', 'Yoga'], required: true },
  bodyPart: { type: String },
  equipment: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Exercise', exerciseSchema);
