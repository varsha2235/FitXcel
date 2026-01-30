const axios = require('axios');
const User = require('../models/User');

exports.getRecommendation = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user || !user.assessmentTaken) {
      return res.status(400).json({ message: 'Assessment not completed' });
    }

    const { age, gender, height, weight, fitnessGoal, activityLevel, dietPreference, targetBodyArea } = user.assessment;

    // HuggingFace API call
    const prompt = `Based on Age: ${age}, Gender: ${gender}, Height: ${height}cm, Weight: ${weight}kg, Goal: ${fitnessGoal}, Activity: ${activityLevel}, Diet: ${dietPreference}, Target Area: ${targetBodyArea}. Suggest weekly workout and diet in JSON format with workout_plan as array of {day, exercise, sets, reps} and diet_plan as array of {meal, items, calories}.`;

    let aiResponse;
    if (process.env.HUGGINGFACE_API_KEY) {
      const response = await axios.post(
        'https://api-inference.huggingface.co/models/HuggingFaceH4/zephyr-7b-beta',
        { inputs: prompt },
        { headers: { Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}` } }
      );
      aiResponse = response.data[0].generated_text;
    } else {
      // Mock response
      aiResponse = JSON.stringify({
        workout_plan: [
          { day: 'Monday', exercise: 'Push-ups', sets: 3, reps: 10 },
          { day: 'Tuesday', exercise: 'Squats', sets: 3, reps: 15 }
        ],
        diet_plan: [
          { meal: 'Breakfast', items: 'Oatmeal with fruits', calories: 300 },
          { meal: 'Lunch', items: 'Grilled chicken salad', calories: 500 }
        ]
      });
    }

    // Parse AI response (assume it's JSON)
    let plan;
    try {
      plan = JSON.parse(aiResponse);
    } catch (e) {
      plan = {
        workout_plan: [{ day: 'Monday', exercise: 'Push-ups', sets: 3, reps: 10 }],
        diet_plan: [{ meal: 'Breakfast', items: 'Oatmeal', calories: 300 }]
      };
    }

    user.aiPlan = plan;
    await user.save();

    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.chat = async (req, res) => {
  try {
    const { message } = req.body;

    // Simple mock responses based on keywords - updated for accuracy
    let reply = "That's a great question! Keep up the good work! 🔥";

    if (message.toLowerCase().includes('workout') || message.toLowerCase().includes('exercise')) {
      reply = "For effective workouts, focus on compound exercises like squats, deadlifts, and push-ups. Aim for 3-4 sets of 8-12 reps. Remember to warm up and cool down! Always consult a doctor before starting new exercises. 💪";
    } else if (message.toLowerCase().includes('diet') || message.toLowerCase().includes('food')) {
      reply = "A balanced diet includes proteins, carbs, and healthy fats. Try to eat whole foods and stay hydrated. Track your calories if you're aiming for weight loss! Consult a nutritionist for personalized advice. 🥗";
    } else if (message.toLowerCase().includes('motivation') || message.toLowerCase().includes('motivate')) {
      reply = "Stay consistent! Set small achievable goals and celebrate your progress. Remember, every expert was once a beginner. You've got this! 🚀";
    } else if (message.toLowerCase().includes('streak')) {
      reply = "Streaks are about building habits. Don't worry if you miss a day - just get back on track. Consistency over perfection! 🔥";
    }

    res.json({ reply });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
