import api from "./api";

const userService = {
  getAllSessions: async () => (await api.get("/user/sessions")).data,
  getMyBookings: async () => (await api.get("/user/bookings")).data,
};

export default userService;
