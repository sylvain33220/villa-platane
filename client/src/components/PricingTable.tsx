import { useState } from "react";
import { useTranslation } from "react-i18next";

import type { PricingPeriod } from "../api/types/pricings.types";

type Currency = "EUR" | "GBP";

interface PricingTablesProps {
  pricing: PricingPeriod[];
}

export default function PricingTables({
  pricing,
}: PricingTablesProps) {

  const { i18n } = useTranslation();

  const [currency, setCurrency] = useState<Currency>("EUR");

  const language = i18n.resolvedLanguage ?? i18n.language;
  const isEnglish = language.startsWith("en");

  const periods = [...pricing]
    .filter((period) => period.active)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const nights = [
    ...new Set(
      periods.flatMap((period) =>
        period.rates.map((rate) => rate.nights),
      ),
    ),
  ].sort((a, b) => a - b);

  const formatPrice = (amount: number) =>
    new Intl.NumberFormat(isEnglish ? "en-GB" : "fr-FR", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);

  if (periods.length === 0) {
    return (
      <p className="pricing-tables__empty">
        {isEnglish
          ? "No pricing is currently available."
          : "Aucun tarif n'est disponible actuellement."}
      </p>
    );
  }

  return (
    <div className="pricing-tables">
      <div className="pricing-tables__toolbar">
        <span>
          {isEnglish ? "Currency" : "Devise"}
        </span>

        <div
          className="pricing-tables__currency"
          role="group"
          aria-label={isEnglish ? "Currency" : "Devise"}
        >
          <button
            type="button"
            className={currency === "EUR" ? "is-active" : ""}
            aria-pressed={currency === "EUR"}
            onClick={() => setCurrency("EUR")}
          >
            EUR (€)
          </button>

          <button
            type="button"
            className={currency === "GBP" ? "is-active" : ""}
            aria-pressed={currency === "GBP"}
            onClick={() => setCurrency("GBP")}
          >
            GBP (£)
          </button>
        </div>
      </div>

      <div className="pricing-tables__scroll">
        <table className="pricing-tables__table">
          <thead>
            <tr>
              <th scope="col">
                {isEnglish ? "Nights" : "Nuits"}
              </th>

              {periods.map((period) => (
                <th scope="col" key={period.id}>
                  {isEnglish ? period.titleEn : period.titleFr}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {nights.map((night) => (
              <tr key={night}>
                <th scope="row">
                  {night}{" "}
                  {isEnglish
                    ? night === 1
                      ? "night"
                      : "nights"
                    : night === 1
                      ? "nuit"
                      : "nuits"}
                </th>

                {periods.map((period) => {
                  const rate = period.rates.find(
                    (rate) => rate.nights === night,
                  );

                  return (
                    <td key={period.id}>
                      {rate
                        ? formatPrice(
                            currency === "EUR"
                              ? rate.amountEur
                              : rate.amountGbp,
                          )
                        : "—"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}