import api from './api';

const aiService = {
  // Create a new blank session
  createSession: async (title = 'New Chat') => {
    const response = await api.post('/ai/sessions', { title });
    return response.data;
  },

  // Send a message to specific session
  sendMessage: async (data) => {
    // data = { sessionId, sender, content }
    const response = await api.post('/ai/messages', data);
    return response.data;
  },

  // Get specific session's messages
  getHistory: async (sessionId) => {
    const response = await api.get(`/ai/sessions/${sessionId}/messages`);
    return response.data;
  },

  // Get LIST of all my sessions (The missing part)
  getSessions: async () => {
    const response = await api.get('/ai/sessions');
    return response.data;
  }
};

export default aiService;