import api from "./api";
import type { UserQuery } from "../types/user";

export interface CreateUserRequest {
  name: string;
  email: string;
  roleId: string;
  isActive: boolean;
}

const userService = {
  getUsers: async (query: UserQuery) => {
    const response = await api.get("/api/v1/users", {
      params: query,
    });

    return response.data;
  },

  updateUser: async (id: string, user: CreateUserRequest) => {
    const response = await api.put(`/api/v1/users/${id}`, user);
    return response.data;
  },

  createUser: async (user: CreateUserRequest) => {
    const response = await api.post("/api/v1/users", user);
    return response.data;
  },

  deleteUser: async (id: string) => {
    const response = await api.delete(`/api/v1/users/${id}`);
    return response.data;
  },
};

export default userService;