// import api from "./api";

// const mentorService = {
//   getProfile: async () => (await api.get("/mentor/profile")).data,
//   updateProfile: async (data) => (await api.put("/mentor/profile", data)).data,
//   createSession: async (data) => (await api.post("/mentor/sessions", data)).data,
//   getMySessions: async () => (await api.get("/mentor/sessions")).data,
//   getMyBookings: async () => (await api.get("/mentor/bookings")).data,
// };

// export default mentorService;

// src/services/mentorService.js
// src/services/mentorService.js





// src/services/mentorService.js
import api from "./api";

const mentorService = {
  getProfile: async () => (await api.get("/mentor/profile")).data,
  updateProfile: async (data) =>
    (await api.put("/mentor/profile", data)).data,

  createSession: async (data) =>
    (await api.post("/mentor/sessions", data)).data,

  getMySessions: async () => (await api.get("/mentor/sessions")).data,
  getMyBookings: async () => (await api.get("/mentor/bookings")).data,

  deleteSession: async (sessionId) =>
    (await api.delete(`/mentor/sessions/${sessionId}`)).data,
};

export default mentorService;