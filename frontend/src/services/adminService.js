import api from "./api";

const adminService = {
  getOverview: async () => (await api.get("/admin/overview")).data,
  getMentors: async () => (await api.get("/admin/mentors")).data,
  approveMentor: async (id) => (await api.patch(`/admin/mentors/${id}/approve`)).data,
  deleteMentor: async (id) => (await api.delete(`/admin/mentors/${id}`)).data,
  getUsers: async () => (await api.get("/admin/users")).data,
};

export default adminService;
