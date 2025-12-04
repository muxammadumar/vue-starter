import { defineStore } from "pinia";
import Cookies from "js-cookie";

interface ISettingsState {
  locale: string;
}

export const useSettingsStore = defineStore("settings", {
  state: (): ISettingsState => ({
    locale: Cookies.get("akfaadmin_language") || "ru",
  }),
  actions: {
    setLocale(newLocale: string) {
      this.locale = newLocale;
      Cookies.set("akfaadmin_language", newLocale), { expires: 7 };
    },
  },
});
