import { defineStore } from "pinia";
import type { IAppeal, IAppealStatus } from "@/types/services/appeals";

export const useAppealsStore = defineStore("appeals", {
  state: () => ({
    appeals: [] as IAppeal[],
  }),
  actions: {
    setAppeals(data: IAppeal[]) {
      this.appeals = data;
    },
    updateAppeal(id: number, status: IAppealStatus) {
      const item = this.appeals.find((a) => a.id === id);
      if (item) item.status = status;
    },
  },
});
