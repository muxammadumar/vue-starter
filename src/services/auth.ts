import api from "@/plugins/axios";

import type {
  ILoginPayload,
  ILoginResponse,
  IForgotPasswordRequest,
  IUser,
} from "@/types/services/auth";

export const authService = {
  async login(payload: ILoginPayload) {
    const { data } = await api.post<ILoginResponse>(
      "/auth-admin/login",
      payload
    );
    return data;
  },

  async forgotPassword(payload: IForgotPasswordRequest) {
    const { data } = await api.post<ILoginResponse>(
      "/auth-admin/forgot-password",
      payload
    );
    return data;
  },

  async getProfile() {
    const { data } = await api.get<IUser>("/auth-admin/get-user");
    return data;
  },
  async logout(): Promise<void> {
    await api.post("/auth-admin/logout");
  },
};
