import api from "@/plugins/axios";

import type { ILoginPayload, ILoginResponse } from "@/types/services/auth";

export const authService = {
  async login(payload: ILoginPayload) {
    const { data } = await api.post<ILoginResponse>("/auth/login", payload);
    return data;
  },

  async getProfile() {
    const { data } = await api.get<ILoginResponse>("/auth/me");
    return data;
  },
  async logout(): Promise<void> {
    await api.post("/auth/logout");
  },
};
