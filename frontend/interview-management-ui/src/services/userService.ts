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
    const response = await api.get("/users", {
      params: query,
    });

    return response.data;
  },
updateUser: async (id: string, user: CreateUserRequest) => {
  const response = await api.put(`/users/${id}`, user);
  return response.data;
},
  createUser: async (user: CreateUserRequest) => {
    const response = await api.post("/users", user);

    return response.data;
  },

  deleteUser: async (id: string) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  },
};

export default userService;