import { getPricing } from "./pricings.service";
import { AppError } from "../utils/AppError";
import { normalizeReservationDate } from "../utils/reservation-date";
import {getTouristTaxRate} from "./site-settings.service";
interface PricingInput {
  startDate: string;
  endDate: string;
  adults: number;
  children: number;
  pricingDetails?: PricingDetails | null;
}
export interface PricingDetails {
  nights: number;
  baseGuests: number;
  totalGuests: number;
  extraGuests: number;

  baseRate: number;
  extraGuestFee: number;
  extraGuestAmount: number;
}
export interface PricingQuote {
  status: "calculated" | "manual";
  accommodationAmount: number | null;
  touristTaxAmount: number | null;
  totalAmount: number | null;
  currency: "EUR";
  nights: number;
  pricingDetails: PricingDetails | null;
  reason?: string;
}

const DAY_MS = 86_400_000;

const parseDate = (value: string | Date): number => {
  const date = normalizeReservationDate(value);

  return Date.parse(`${date}T00:00:00Z`);
};

function getNightDates(
  startDate: string | Date,
  endDate: string | Date,
): string[] {
  const start = parseDate(startDate);
  const end = parseDate(endDate);

  if (end <= start) {
    throw new AppError("Invalid reservation dates", 400);
  }

  const nights = (end - start) / DAY_MS;

  if (nights > 365) {
    throw new AppError("Stay duration is too long", 400);
  }

  return Array.from({ length: nights }, (_, index) =>
    new Date(start + index * DAY_MS)
      .toISOString()
      .slice(0, 10),
  );
}

function isDateInPeriod(
  date: string,
  period: {
    startMonth: number | null;
    startDay: number | null;
    endMonth: number | null;
    endDay: number | null;
  },
): boolean {
  // If any boundary value is missing, the period is not applicable.
  if (
    period.startMonth === null ||
    period.startDay === null ||
    period.endMonth === null ||
    period.endDay === null
  ) {
    return false;
  }

  const monthDay = date.slice(5);

  const start =
    `${String(period.startMonth).padStart(2, "0")}-` +
    String(period.startDay).padStart(2, "0");

  const end =
    `${String(period.endMonth).padStart(2, "0")}-` +
    String(period.endDay).padStart(2, "0");

  // Prend aussi en charge une saison traversant le 31 décembre.
  return start <= end
    ? monthDay >= start && monthDay <= end
    : monthDay >= start || monthDay <= end;
}

export async function calculateReservationPricing(
  input: PricingInput,
): Promise<PricingQuote> {
  const nightsDates = getNightDates(
    input.startDate,
    input.endDate,
  );

  const nights = nightsDates.length;
  const guests = input.adults + input.children;

  const pricing = await getPricing();

  const matchingPeriods = nightsDates.map((date) =>
    pricing.filter((period) =>
      isDateInPeriod(date, period),
    ),
  );

  if (
    matchingPeriods.some((matches) => matches.length !== 1)
  ) {
    return {
      status: "manual",
      accommodationAmount: null,
      touristTaxAmount: null,
      totalAmount: null,
      currency: "EUR",
      nights,
      pricingDetails: null,
      reason: "Missing or overlapping pricing periods",
    };
  }

  const periodIds = new Set(
    matchingPeriods.map((matches) => matches[0].id),
  );

  if (periodIds.size !== 1) {
    return {
      status: "manual",
      accommodationAmount: null,
      touristTaxAmount: null,
      totalAmount: null,
      currency: "EUR",
      nights,
      pricingDetails: null,
      reason: "Stay crosses multiple pricing periods",
    };
  }

  const period = matchingPeriods[0][0];

  if (period.maxGuests !== null && guests > period.maxGuests) {
    throw new AppError(
      "Maximum guest capacity exceeded",
      400,
    );
  }

  const rate = period.rates.find(
    (item) => item.nights === nights,
  );

  if (!rate || rate.amountEur === null) {
    return {
      status: "manual",
      accommodationAmount: null,
      touristTaxAmount: null,
      totalAmount: null,
      currency: "EUR",
      nights,
      pricingDetails: null,
      reason: "No rate defined for this stay duration",
    };
  }

  if (period.baseGuests === null) {
  return {
    status: "manual",
    accommodationAmount: null,
    touristTaxAmount: null,
    totalAmount: null,
    currency: "EUR",
    nights,
    pricingDetails: null,
    reason: "Base guest capacity is not configured",
  };
}

// Nombre de personnes supplémentaires
const extraGuests = Math.max(
  0,
  guests - period.baseGuests,
);

// Supplément défini dans pricing_periods
if (
  extraGuests > 0 &&
  period.extraGuestFeeEur === null
) {
  return {
    status: "manual",
    accommodationAmount: null,
    touristTaxAmount: null,
    totalAmount: null,
    currency: "EUR",
    nights,
    pricingDetails: null,
    reason: "Extra guest fee is not configured",
  };
}

// Supplément appliqué une seule fois pour le séjour
const extraGuestAmount =
  extraGuests * (period.extraGuestFeeEur ?? 0);

// Tarif de base + supplément personnes
const accommodationAmount = Math.round(
  (rate.amountEur + extraGuestAmount) * 100,
) / 100;
const touristTaxRate = await getTouristTaxRate();

const touristTaxAmount = Math.round(
  input.adults * nights * touristTaxRate * 100,
) / 100;
return {
  status: "calculated",
  accommodationAmount,
  touristTaxAmount,
  totalAmount: Math.round(
    (accommodationAmount + touristTaxAmount) * 100,
  ) / 100,
  currency: "EUR",
  nights,
  pricingDetails: {
    nights,
    baseGuests: period.baseGuests,
    totalGuests: guests,
    extraGuests,
    baseRate: rate.amountEur,
    extraGuestFee: period.extraGuestFeeEur ?? 0,
    extraGuestAmount,
  },
};
}