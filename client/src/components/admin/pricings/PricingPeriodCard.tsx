import { CalendarDays, Pencil, Users } from "lucide-react";

import type { PricingPeriod } from "../../../api/types/admin/pricings.types";

interface Props {
  period: PricingPeriod;
  onEdit: (period: PricingPeriod) => void;
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const formatPeriodDate = (month: number | null, day: number | null) => {
  if (!month || !day) return "Not defined";

  return `${day} ${MONTHS[month - 1]}`;
};

const formatAmount = (amount: number | null, currency: "EUR" | "GBP") => {
  if (amount === null) return "—";

  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
};

export default function PricingPeriodCard({ period, onEdit }: Props) {
  const periodStart = formatPeriodDate(period.startMonth, period.startDay);

  const periodEnd = formatPeriodDate(period.endMonth, period.endDay);

  const sortedRates = [...period.rates].sort((a, b) => a.nights - b.nights);

  return (
    <article className="pricing-period-card">
      <header className="pricing-period-card__header">
        <div>
          <h2>{period.titleEn}</h2>

          <p className="pricing-period-card__subtitle">{period.titleFr}</p>
        </div>

        <span
          className={`pricing-period-card__status ${
            period.active
              ? "pricing-period-card__status--active"
              : "pricing-period-card__status--inactive"
          }`}
        >
          {period.active ? "Active" : "Inactive"}
        </span>
      </header>

      <div className="pricing-period-card__information">
        <p>
          <CalendarDays size={17} />
          {periodStart} – {periodEnd}
        </p>

        <p>
          <Users size={17} />
          {period.baseGuests
            ? `Base: ${period.baseGuests} guests`
            : "Standard occupancy"}
          {" · "}
          Maximum: {period.maxGuests ?? "—"} guests
        </p>

        {(period.extraGuestFeeEur !== null ||
          period.extraGuestFeeGbp !== null) && (
          <p>
            Extra guest fee: {formatAmount(period.extraGuestFeeEur, "EUR")}
            {" / "}
            {formatAmount(period.extraGuestFeeGbp, "GBP")}
          </p>
        )}
      </div>

      <div className="pricing-period-card__rates">
        <table>
          <thead>
            <tr>
              <th>Nights</th>
              <th>EUR</th>
              <th>GBP</th>
            </tr>
          </thead>

          <tbody>
            {sortedRates.map((rate) => (
              <tr key={rate.id}>
                <td>
                  {rate.nights} {rate.nights === 1 ? "night" : "nights"}
                </td>

                <td>{formatAmount(rate.amountEur, "EUR")}</td>

                <td>{formatAmount(rate.amountGbp, "GBP")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer className="pricing-period-card__footer">
        <button type="button" onClick={() => onEdit(period)}>
          <Pencil size={16} />
          Edit pricing
        </button>
      </footer>
    </article>
  );
}
