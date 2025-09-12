import { useI18n } from "vue-i18n";
import { useSettingsStore } from "@/store/settings";

export function useLocale() {
  const { locale } = useI18n();
  const settings = useSettingsStore();

  locale.value = settings.locale;

  const setLocale = (newLocale: string) => {
    locale.value = newLocale;
    settings.setLocale(newLocale);
  };

  return {
    locale,
    setLocale,
  };
}
