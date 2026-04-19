import AsyncStorage from "@react-native-async-storage/async-storage";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import ru from "./locales/ru.json";
import uz from "./locales/uz.json";

const LANG_KEY = "app_language";

export async function initI18n() {
  const saved = await AsyncStorage.getItem(LANG_KEY);
  await i18n.use(initReactI18next).init({
    compatibilityJSON: "v4",
    resources: {
      en: { translation: en },
      ru: { translation: ru },
      uz: { translation: uz },
    },
    lng: saved || "uz",
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });
}

export async function setAppLanguage(lng: "uz" | "ru" | "en") {
  await AsyncStorage.setItem(LANG_KEY, lng);
  await i18n.changeLanguage(lng);
}

export default i18n;
