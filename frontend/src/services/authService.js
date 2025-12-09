import api from "./api";

const authService = {
  login: async (creds) => (await api.post("/auth/login", creds)).data,
  registerUser: async (data) => (await api.post("/auth/register/user", data)).data,
  registerMentor: async (data) => (await api.post("/auth/register/mentor", data)).data,
  forgotPassword: async (email) => (await api.post("/auth/forgot-password", { email })).data,
  resetPassword: async (data) => (await api.post("/auth/reset-password", data)).data,
};

export default authService;
