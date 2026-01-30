// In-memory storage for chat messages (for beginner chatbot)
const chatHistory = {};

function getNextId() {
  return Date.now() + Math.random();
}

// Simple similarity function for fuzzy matching
function calculateSimilarity(str1, str2) {
  const longer = str1.length > str2.length ? str1 : str2;
  const shorter = str1.length > str2.length ? str2 : str1;
  if (longer.length === 0) return 1.0;
  const distance = levenshteinDistance(longer, shorter);
  return (longer.length - distance) / longer.length;
}

function levenshteinDistance(str1, str2) {
  const matrix = [];
  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }
  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return matrix[str2.length][str1.length];
}

function getBotResponse(message) {
  const lowerMessage = message.toLowerCase().trim();

  // Define intents and responses
  const intents = [
    {
      keywords: ['workout', 'beginner', 'exercise', 'start'],
      response: "Start with simple full-body workouts like squats, pushups, planks, and brisk walking for 20–30 minutes. Focus on consistency more than intensity."
    },
    {
      keywords: ['lose weight', 'weight loss', 'diet', 'calories'],
      response: "Combine 30 mins of daily activity with a calorie-controlled diet. Eat more vegetables, lean protein, and stay hydrated. Avoid sugary snacks and late-night eating."
    },
    {
      keywords: ['healthy eating', 'nutrition', 'food', 'eat'],
      response: "Choose balanced meals: include fruits, veggies, whole grains, and protein. Cut down on processed food and fried items. Drink plenty of water."
    },
    {
      keywords: ['motivate', 'motivation', 'encourage', 'inspire'],
      response: "Every small effort counts! Stay consistent, remember why you started, and don't compare yourself to others. Progress is progress, no matter how small."
    }
  ];

  // Check for exact or fuzzy match
  for (const intent of intents) {
    for (const keyword of intent.keywords) {
      if (lowerMessage.includes(keyword) || calculateSimilarity(lowerMessage, keyword) > 0.6) {
        return intent.response;
      }
    }
  }

  // Fallback for unrecognized input
  return "I'm still learning! Try asking me about workouts, weight loss, healthy eating, or motivation.";
}

exports.sendMessage = async (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.userId || 'anonymous'; // Allow anonymous for testing

    // Initialize user history if not exists
    if (!chatHistory[userId]) {
      chatHistory[userId] = [];
    }

    // Save user message
    const userMessage = {
      _id: getNextId(),
      userId,
      sender: 'user',
      message,
      timestamp: new Date(),
    };
    chatHistory[userId].push(userMessage);

    // Get bot response using simple logic
    const aiReply = getBotResponse(message);

    // Save bot message
    const botMessage = {
      _id: getNextId(),
      userId,
      sender: 'bot',
      message: aiReply,
      timestamp: new Date(),
    };
    chatHistory[userId].push(botMessage);

    res.json({ reply: aiReply });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const userId = req.params.userId || req.userId || 'anonymous';

    const messages = chatHistory[userId] || [];

    // Return in format expected by frontend
    const formattedMessages = messages.map(msg => ({
      _id: msg._id,
      sender: msg.sender,
      message: msg.message,
      timestamp: msg.timestamp,
    }));

    res.json(formattedMessages);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
