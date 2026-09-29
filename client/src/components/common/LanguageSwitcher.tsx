import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage ?? "fr";

  const changeLanguage = (language: "fr" | "en") => {
    void i18n.changeLanguage(language);
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => changeLanguage("fr")}
        disabled={currentLanguage === "fr"}
        aria-label="Français"
      >
        FR
      </button>

      <button
        type="button"
        onClick={() => changeLanguage("en")}
        disabled={currentLanguage === "en"}
        aria-label="English"
      >
        EN
      </button>
    </div>
  );
}