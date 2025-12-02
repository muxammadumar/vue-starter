import api from "@/plugins/axios";

export const appealsService = {
  async getAppeals() {
    const { data } = await api.get("/appeals");
    return data;
  },
};
