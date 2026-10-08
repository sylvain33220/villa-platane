import { useTranslation } from "react-i18next";

import "../../styles/directions-modal.css";

interface DirectionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DirectionsModal({
  isOpen,
  onClose,
}: DirectionsModalProps) {
  const { t } = useTranslation();

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="directions-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="directions-modal-title"
    >
      <button
        type="button"
        className="directions-modal__backdrop"
        onClick={onClose}
        aria-label={t("contact.directions.close")}
      />

      <div className="directions-modal__content">
        <div className="directions-modal__header">
          <h2 id="directions-modal-title">
            {t("contact.directions.title")}
          </h2>

          <button
            type="button"
            className="directions-modal__close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <p>{t("contact.directions.description")}</p>

        <a
          className="directions-modal__button"
          href="https://www.google.com/maps/dir/?api=1&destination=529%20Route%20de%20l%27%C3%A9glise%20d%27Agnac%2C%2047800%20Agnac%2C%20France"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("contact.directions.openMaps")}
        </a>
      </div>
    </div>
  );
}