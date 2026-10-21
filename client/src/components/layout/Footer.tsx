import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import "../../styles/footer.css";

export default function Footer() {
  const { t, i18n } = useTranslation();

  const currentYear = new Date().getFullYear();
  const lang = i18n.resolvedLanguage?.startsWith("fr") ? "fr" : "en";

  return (
    <footer className="site-footer">
      <div className="site-footer__content">
        <p className="site-footer__copyright">
          © {currentYear} Villa Platane
        </p>

        <nav
          className="site-footer__nav"
          aria-label={t("footer.navigationAriaLabel")}
        >
          <Link to={`/${lang}/contact`}>
            {t("navigation.contact")}
          </Link>

          <Link to={`/${lang}/booking`}>
            {t("navigation.booking")}
          </Link>
        </nav>

        <p className="site-footer__credit">
          {t("footer.developedBy")}{" "}
          <a
            href="https://studio-purple.fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            Studio Purple
          </a>
        </p>
      </div>
    </footer>
  );
}