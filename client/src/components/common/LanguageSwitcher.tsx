import { useTranslation } from "react-i18next";
import flagFr from "../../assets/icons/flag_fr.png";
import flagEn from "../../assets/icons/flag_en.png";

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
      <img
        src= {flagFr}
        alt=""
        width={30}
        height={30}
      />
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
        <img
          src={flagEn}
          alt=""
          width={30}
          height={30}
        />
      </button>
    </div>
  );
}