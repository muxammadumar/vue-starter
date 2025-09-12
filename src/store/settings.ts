import { defineStore } from "pinia";

interface ISettingsState {
  locale: string;
}

export const useSettingsStore = defineStore("settings", {
  state: (): ISettingsState => ({
    locale: localStorage.getItem("locale") || "en",
  }),
  actions: {
    setLocale(newLocale: string) {
      this.locale = newLocale;
      localStorage.setItem("locale", newLocale);
    },
  },
});
