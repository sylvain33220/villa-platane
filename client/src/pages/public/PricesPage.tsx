import { useTranslation } from "react-i18next";

import "../../styles/prices.css";

export default function PricesPage() {
  const { t } = useTranslation();

  return (
    <section className="prices-page">
      <article className="prices-card">
        <div className="prices-card__content">
          <h1 className="prices-card__title">
            {t("prices.title")}
          </h1>

          <p className="prices-card__intro">
            {t("prices.intro")}
          </p>
        </div>

        <div className="prices-card__table-wrapper">
          <div className="prices-card__table-placeholder">
            {t("prices.tableComingSoon")}
          </div>
        </div>

        <div className="prices-card__content prices-card__rules">
          <h2>{t("prices.conditions.title")}</h2>

          <p>{t("prices.conditions.minimumStay")}</p>
          <p>{t("prices.conditions.peakSeason")}</p>
          <p>{t("prices.conditions.longStay")}</p>

          <h2>{t("prices.payment.title")}</h2>

          <p>{t("prices.payment.deposit")}</p>
          <p>{t("prices.payment.method")}</p>
        </div>
      </article>
    </section>
  );
}