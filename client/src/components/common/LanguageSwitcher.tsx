
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import flagFr from "../../assets/icons/flag_fr.png";
import flagEn from "../../assets/icons/flag_en.png";

import "../../styles/language-switcher.css";

type SupportedLanguage = "fr" | "en";

export default function LanguageSwitcher() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { lang } = useParams<{ lang: string }>();

  const currentLanguage: SupportedLanguage =
    lang === "en" ? "en" : "fr";

  const changeLanguage = (language: SupportedLanguage) => {
    if (language === currentLanguage) return;

    const segments = location.pathname.split("/");

    // Remplace uniquement le préfixe de langue.
    segments[1] = language;

    const nextPath = segments.join("/") || `/${language}/`;

    navigate({
      pathname: nextPath,
      search: location.search,
      hash: location.hash,
    });
  };

  return (
    <div
      className="language-switcher"
      role="group"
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
        <img src={flagFr} alt="" width={30} height={30} />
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
        <img src={flagEn} alt="" width={30} height={30} />
      </button>
    </div>
  );
}
