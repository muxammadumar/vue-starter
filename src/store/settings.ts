import { defineStore } from "pinia";
import Cookies from "js-cookie";
import type { ISettingsState } from "@/types";

export const useSettingsStore = defineStore("settings", {
  state: (): ISettingsState => ({
    locale: Cookies.get("akfaadmin_language") || "ru",
  }),
  actions: {
    setLocale(newLocale: string) {
      Cookies.set("akfaadmin_language", newLocale), { expires: 7 };
      this.locale = newLocale;
    },
  },
});
