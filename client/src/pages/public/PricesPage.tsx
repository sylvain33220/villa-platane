import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { pricingsApi } from "../../api/service/pricings.api";
import type { PricingPeriod } from "../../api/types/pricings.types";

import PricingTables from "../../components/PricingTable";

import type { MetaFunction } from "react-router";
import { buildSeoMeta, getSeoLanguage } from "../../seo/seo.meta";

import "../../styles/prices.css";

export const meta: MetaFunction = ({ params }) => {
  return buildSeoMeta("prices", getSeoLanguage(params.lang));
};


export default function PricesPage() {
  const { t } = useTranslation();

  const [pricing, setPricing] = useState<PricingPeriod[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPricing() {
      try {
        setLoading(true);
        setError(false);

        const response = await pricingsApi.getAll({
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setPricing(response.pricing);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("PRICING API ERROR :", error);
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadPricing();

    return () => controller.abort();
  }, []);

  return (
    <section className="prices-page">
      <article className="prices-card">
        <div className="prices-card__content">
          <h1 className="prices-card__title">{t("prices.title")}</h1>

          <p className="prices-card__intro">{t("prices.intro")}</p>
        </div>

        <div className="prices-card__table-wrapper">
          {loading ? (
            <p>{t("prices.loading")}</p>
          ) : error ? (
            <p role="alert">{t("prices.loadError")}</p>
          ) : (
            <PricingTables pricing={pricing} />
          )}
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
