import { useTranslation } from "react-i18next";

import "../../styles/contact-map.css";

interface ContactMapProps {
  onDirections: () => void;
}

export default function ContactMap({
  onDirections,
}: ContactMapProps) {
  const { t } = useTranslation();

  return (
    <div className="contact-map">
      <iframe
        className="contact-map__iframe"
        title={t("contact.map.title")}
        src="https://www.google.com/maps?q=529%20Route%20de%20l%27%C3%A9glise%20d%27Agnac%2C%2047800%20Agnac%2C%20France&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />

      <button
        type="button"
        className="contact-map__directions"
        onClick={onDirections}
      >
        {t("contact.map.directions")}
      </button>
    </div>
  );
}