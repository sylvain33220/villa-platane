import { useTranslation } from "react-i18next";

import "../../styles/contact-details.css";

export default function ContactDetails() {
  const { t } = useTranslation();

  return (
    <div className="contact-details">
      <div className="contact-details__item">
        <span className="contact-details__label">
          {t("contact.addressLabel")}
        </span>

        <address>
          529 Route de l’église d’Agnac
          <br />
          47800 Agnac
          <br />
          France
        </address>
      </div>

      <div className="contact-details__item">
        <span className="contact-details__label">
          {t("contact.phoneLabel")}
        </span>

        <a href="tel:+33682025789">
          +33 6 82 02 57 89
        </a>

        <a href="tel:+33675899978">
          +33 6 75 89 99 78
        </a>
      </div>

      <div className="contact-details__item">
        <span className="contact-details__label">
          {t("contact.emailLabel")}
        </span>

        <a href="mailto:contact@villaplatane.com">
          contact@villaplatane.com
        </a>
      </div>

      <div className="contact-details__item">
        <span className="contact-details__label">
          {t("contact.gpsLabel")}
        </span>

        <span>
          44° 39' 22.59'' N · 0° 22' 11.676'' E
        </span>
      </div>
    </div>
  );
}