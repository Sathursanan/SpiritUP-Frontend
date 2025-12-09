import api from "./api";

const bookingService = {
  createBooking: async (sessionId) => (await api.post("/bookings", { sessionId })).data,
  confirmBooking: async (sessionId) => (await api.post("/bookings/confirm", { sessionId })).data,
};

export default bookingService;
