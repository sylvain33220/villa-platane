import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div>
        <p>
          © {currentYear} Villa Platane
        </p>

        <nav aria-label="Navigation secondaire">
          <Link to="/contact">{t("navigation.contact")}</Link>
          <Link to="/booking">{t("navigation.booking")}</Link>
        </nav>
      </div>
    </footer>
  );
}