import { createI18n } from "vue-i18n";
import ru from "@/locales/ru.json";
import en from "@/locales/en.json";
import uz from "@/locales/uz.json";

import Cookies from "js-cookie";

const savedLanguage = Cookies.get("akfaadmin_language") || "en";

export const i18n = createI18n({
  locale: savedLanguage,
  fallbackLocale: "en",
  legacy: false,
  globalInjection: true,
  messages: {
    ru,
    en,
    uz,
  },
});
