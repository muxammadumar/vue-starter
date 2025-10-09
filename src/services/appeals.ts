import api from "@/plugins/axios";

export const appealsService = {
  async getAppeals() {
    const { data } = await api.get("/appeals");
    return data;
  },
  // async login(payload: ILoginPayload) {
  //   const { data } = await api.post<ILoginResponse>("/auth/login", payload);
  //   return data;
  // },

  // async getProfile() {
  //   const { data } = await api.get<ILoginResponse>("/auth/me");
  //   return data;
  // },
  // async logout(): Promise<void> {
  //   await api.post("/auth/logout");
  // },
};
