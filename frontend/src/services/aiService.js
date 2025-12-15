// import api from './api';

// const aiService = {
//   // Create a new blank session
//   createSession: async (title = 'New Chat') => {
//     const response = await api.post('/ai/sessions', { title });
//     return response.data;
//   },

//   // Send a message to specific session
//   sendMessage: async (data) => {
//     // data = { sessionId, sender, content }
//     const response = await api.post('/ai/messages', data);
//     return response.data;
//   },

//   // Get specific session's messages
//   getHistory: async (sessionId) => {
//     const response = await api.get(`/ai/sessions/${sessionId}/messages`);
//     return response.data;
//   },

//   // Get LIST of all my sessions (The missing part)
//   getSessions: async () => {
//     const response = await api.get('/ai/sessions');
//     return response.data;
//   }
// };

// export default aiService;




// src/services/aiService.js
import api from './api';

const aiService = {
  // USER: Create a new blank session
  createSession: async (title = 'New Chat') => {
    const response = await api.post('/ai/sessions', { title });
    return response.data;
  },

  // USER (and AI/internal): Send a message to specific session
  // data = { sessionId, sender, content }
  sendMessage: async (data) => {
    const response = await api.post('/ai/messages', data);
    return response.data;
  },

  // USER: Get specific session's messages (only own sessions)
  getHistory: async (sessionId) => {
    const response = await api.get(`/ai/sessions/${sessionId}/messages`);
    return response.data;
  },

  // USER: Get LIST of all my sessions
  getSessions: async () => {
    const response = await api.get('/ai/sessions');
    return response.data;
  },

  // ---------- ADMIN METHODS (NEW) ----------

  // ADMIN: get all AI chat sessions (with user info)
  adminGetAllSessions: async () => {
    const response = await api.get('/ai/admin/sessions');
    return response.data;
  },

  // ADMIN: get all sessions for a given user
  adminGetUserSessions: async (userId) => {
    const response = await api.get(`/ai/admin/users/${userId}/sessions`);
    return response.data;
  },

  // ADMIN: get messages for any session
  adminGetSessionMessages: async (sessionId) => {
    const response = await api.get(`/ai/admin/sessions/${sessionId}/messages`);
    return response.data;
  },
};

export default aiService;