import { useTranslation } from "react-i18next";

import "../../styles/language-switcher.css";

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  const currentLanguage = i18n.language.startsWith("fr")
    ? "fr"
    : "en";

  const changeLanguage = (language: "fr" | "en") => {
    void i18n.changeLanguage(language);
  };

  return (
    <div
      className="language-switcher"
      aria-label={t("language.label")}
    >
      <button
        type="button"
        className={`language-switcher__button ${
          currentLanguage === "fr"
            ? "language-switcher__button--active"
            : ""
        }`}
        onClick={() => changeLanguage("fr")}
        aria-label={t("language.french")}
        aria-pressed={currentLanguage === "fr"}
      >
        <span aria-hidden="true">🇫🇷</span>
      </button>

      <button
        type="button"
        className={`language-switcher__button ${
          currentLanguage === "en"
            ? "language-switcher__button--active"
            : ""
        }`}
        onClick={() => changeLanguage("en")}
        aria-label={t("language.english")}
        aria-pressed={currentLanguage === "en"}
      >
        <span aria-hidden="true">🇬🇧</span>
      </button>
    </div>
  );
}