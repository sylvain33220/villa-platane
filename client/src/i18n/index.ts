// import i18n from "i18next";
// import LanguageDetector from "i18next-browser-languagedetector";
// import { initReactI18next } from "react-i18next";

// import en from "./locales/en.json";
// import fr from "./locales/fr.json";

// void i18n
//   .use(LanguageDetector)
//   .use(initReactI18next)
//   .init({
//     resources: {
//       fr: {
//         translation: fr,
//       },
//       en: {
//         translation: en,
//       },
//     },

//     fallbackLng: "fr",
//     supportedLngs: ["fr", "en"],

//     interpolation: {
//       escapeValue: false,
//     },

//     detection: {
//       order: ["localStorage", "navigator"],
//       caches: ["localStorage"],
//       lookupLocalStorage: "villaPlataneLanguage",
//     },

//     react: {
//       useSuspense: true,
//     },
//   });
// const updateDocumentLanguage = (language: string) => {
//   document.documentElement.lang = language;
// };

// updateDocumentLanguage(i18n.resolvedLanguage ?? "fr");

// i18n.on("languageChanged", updateDocumentLanguage);

// export default i18n;


import { createInstance } from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import fr from "./locales/fr.json";

export type SupportedLanguage = "fr" | "en";

export function getLanguageFromPath(
  pathname: string,
): SupportedLanguage {
  const lang = pathname.split("/")[1];

  return lang === "en" ? "en" : "fr";
}

export function createI18n(language: SupportedLanguage) {
  const instance = createInstance();

  void instance
    .use(initReactI18next)
    .init({
      lng: language,
      fallbackLng: "fr",
      supportedLngs: ["fr", "en"],

      resources: {
        fr: { translation: fr },
        en: { translation: en },
      },

      defaultNS: "translation",

      interpolation: {
        escapeValue: false,
      },

      // Initialisation synchrone pour le pré-rendu.
      initAsync: false,

      react: {
        useSuspense: false,
      },
    });

  return instance;
}
