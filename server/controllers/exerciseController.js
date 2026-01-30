const axios = require('axios');
const Exercise = require('../models/Exercise');
const { validateExerciseMedia, runMediaSanityCheck } = require('../utils/mediaValidator');

exports.getExerciseVideos = async (req, res) => {
  try {
    const { query } = req.query;
    const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
      params: {
        part: 'snippet',
        maxResults: 5,
        q: `${query} workout`,
        type: 'video',
        key: process.env.YOUTUBE_API_KEY,
      },
    });
    res.json(response.data.items);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch videos' });
  }
};

exports.getExercises = async (req, res) => {
  try {
    let exercises = await Exercise.find({});

    // If no exercises in DB, seed with mock data
    if (exercises.length === 0) {
      const mockExercises = require('../../client/src/utils/mocks').mockExercises;
      const validatedExercises = [];

      for (const mockExercise of mockExercises) {
        const validated = await validateExerciseMedia(mockExercise);
        validatedExercises.push(validated);
      }

      exercises = await Exercise.insertMany(validatedExercises);
      console.log(`Seeded ${exercises.length} exercises with validated media`);
    }

    res.json(exercises);
  } catch (error) {
    console.error('Error fetching exercises:', error);
    res.status(500).json({ error: 'Failed to fetch exercises' });
  }
};

exports.runMediaSanityCheck = async (req, res) => {
  try {
    const exercises = await Exercise.find({});
    const report = await runMediaSanityCheck(exercises);
    res.json(report);
  } catch (error) {
    console.error('Error running media sanity check:', error);
    res.status(500).json({ error: 'Failed to run media sanity check' });
  }
};
