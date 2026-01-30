import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, Send } from 'lucide-react';
import ChatMessage from './ChatMessage';
import api from '../utils/api';

const ChatWindow = ({ isOpen, onClose, user }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadHistory = useCallback(async () => {
    try {
      const response = await api.getChatHistory(user?.id);
      setMessages(
        response.data.map((msg) => ({
          id: msg._id,
          text: msg.message,
          sender: msg.sender,
          timestamp: msg.timestamp,
        }))
      );
    } catch (error) {
      console.error('Failed to load chat history:', error);
    }
  }, [user]);

  useEffect(() => {
    if (isOpen && user) {
      loadHistory();
    }
  }, [isOpen, user, loadHistory]);

  // Canned replies for the 4 quick questions
  const cannedReplies = {
    "What's a good workout for beginners?": `Start simple and build consistency! Try a 20-30 minute routine 3x/week:
- 5 min warm-up (marching, arm circles)
- Bodyweight circuit (2–3 rounds): 10 squats, 8–10 incline/regular push-ups (or knee push-ups), 12 glute bridges, 20s plank
- 5 min cooldown + gentle stretching
Increase reps / rounds slowly and rest at least one day between strength sessions.`,
    'How can I lose weight?': `Focus on a sustainable calorie deficit plus strength training:
1. Aim for a small, steady calorie deficit (250-500 kcal/day).
2. Prioritize protein and fiber-rich foods, control portion sizes.
3. Move regularly — mix cardio + strength (3x/week strength helps preserve muscle).
4. Sleep well and manage stress.
Small consistent changes beat drastic short-term diets.`,
    'Tell me about healthy eating': `Healthy eating focuses on variety and balance:
- Fill half your plate with vegetables and fruits.
- Choose whole grains (brown rice, oats) over refined grains.
- Include lean proteins (eggs, legumes, dairy/plant proteins).
- Use healthy fats (nuts, seeds, olive oil) in moderation.
- Limit added sugars, excessive processed foods, and highly-sugared drinks.`,
    'Motivate me!': `You’ve got this! Start with one small, specific goal today — even a 10-minute walk counts. Celebrate tiny wins, keep track of progress, and remember: consistency over perfection. You're building a healthier future step-by-step. 💪✨`,
  };

  // Generic send handler that supports canned replies first, then API fallback
  const sendMessageText = async (text) => {
    if (!text || !text.trim()) return;

    // create user message immediately
    const userMessage = {
      id: Date.now(),
      text,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    // If there's a canned reply for the exact text, use it immediately
    const canned = cannedReplies[text.trim()];
    if (canned) {
      // Slight delay to make it feel natural (still synchronous from user's POV)
      setTimeout(() => {
        const botMessage = {
          id: Date.now() + 1,
          text: canned,
          sender: 'bot',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
        setLoading(false);
      }, 300); // 300ms looks natural; adjust if you want
      return;
    }

    // Otherwise fall back to API
    try {
      const response = await api.sendChatMessage(text);
      const botMessage = {
        id: Date.now() + 1,
        text: response.data?.reply ?? "Sorry, I couldn't understand that.",
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I'm having trouble responding right now. Try again later!",
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
      console.error('Error sending chat message:', error);
    } finally {
      setLoading(false);
    }
  };

  // keep original handleSend but delegate to sendMessageText
  const handleSend = async () => {
    await sendMessageText(input);
  };

  // Quick replies (auto-send now)
  const quickReplies = [
    "What's a good workout for beginners?",
    'How can I lose weight?',
    'Tell me about healthy eating',
    'Motivate me!',
  ];

  const handleQuickReply = (reply) => {
    // send the reply directly (it will create both user and bot messages)
    sendMessageText(reply);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 w-80 h-96 bg-white rounded-lg shadow-xl flex flex-col z-50">
      <div className="bg-primary text-white p-4 rounded-t-lg flex justify-between items-center">
        <h3 className="font-semibold">Fitness Assistant</h3>
        <button onClick={onClose} className="hover:bg-primary/80 p-1 rounded">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mb-4">
            Hi {user?.name || 'there'}! I'm your fitness assistant. How can I help you today? 💪
          </div>
        )}
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {loading && (
          <div className="text-left mb-3">
            <div className="inline-block p-2 rounded-lg bg-gray-200 text-gray-800">
              Typing...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {messages.length === 0 && (
        <div className="px-4 pb-2">
          <div className="flex flex-wrap gap-2">
            {quickReplies.map((reply, index) => (
              <button
                key={index}
                onClick={() => handleQuickReply(reply)}
                className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded-full text-gray-700"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="p-4 border-t">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything..."
            className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={handleSend}
            disabled={loading}
            className="bg-primary text-white p-2 rounded-lg hover:bg-primary/80 transition-colors disabled:opacity-50"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
