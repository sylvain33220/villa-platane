import { useTranslation } from "react-i18next";

import "../../styles/availability-legend.css";

export default function AvailabilityLegend() {
  const { t } = useTranslation();

  return (
    <div
      className="availability-legend"
      aria-label={t("booking.calendar.legend")}
    >
      <div className="availability-legend__item">
        <span
          className="availability-legend__color availability-legend__color--available"
          aria-hidden="true"
        />
        <span>{t("booking.calendar.available")}</span>
      </div>

      <div className="availability-legend__item">
        <span
          className="availability-legend__color availability-legend__color--unavailable"
          aria-hidden="true"
        />
        <span>{t("booking.calendar.unavailable")}</span>
      </div>
    </div>
  );
}