import api from "./api";

import type { RoleResponse } from "../types/role";

class RoleService {
  async getRoles() {
    const response = await api.get<RoleResponse>("/api/v1/roles");

    return response.data;
  }
}

export default new RoleService();