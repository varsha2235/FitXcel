import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Log connection errors for debugging
    if (!error.response) {
      console.error('❌ Network error - Cannot reach backend:', error.message);
    }
    // Pass error to caller's catch block
    return Promise.reject(error);
  }
);

// Add chat endpoints (allow anonymous for testing)
api.getChatHistory = (userId) => api.get(`/chat/history/${userId || 'anonymous'}`);
api.sendChatMessage = (message) => api.post('/chat/send', { message });

export default api;
