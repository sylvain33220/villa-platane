import { getPricing } from "./pricings.service";
import { AppError } from "../utils/AppError";
import { normalizeReservationDate } from "../utils/reservation-date";
interface ReservationDatesInput {
  startDate: string;
  endDate: string;
}

const DAY_MS = 86_400_000;

const parseDate = (value: string | Date): number => {
  const date = normalizeReservationDate(value);

  return Date.parse(`${date}T00:00:00Z`);
};

const isInPeriod = (
  date: string,
  period: {
    startMonth: number | null;
    startDay: number | null;
    endMonth: number | null;
    endDay: number | null;
  },
): boolean => {
  if (
    period.startMonth == null ||
    period.startDay == null ||
    period.endMonth == null ||
    period.endDay == null
  ) {
    return false;
  }

  const day = date.slice(5);

  const start =
    `${String(period.startMonth).padStart(2, "0")}-${String(period.startDay).padStart(2, "0")}`;

  const end =
    `${String(period.endMonth).padStart(2, "0")}-${String(period.endDay).padStart(2, "0")}`;

  return start <= end
    ? day >= start && day <= end
    : day >= start || day <= end;
};

export const validatePublicReservationRules = async ({
  startDate,
  endDate,
}: ReservationDatesInput): Promise<void> => {
  const start = parseDate(startDate);
  const end = parseDate(endDate);

  const nights = (end - start) / DAY_MS;

  const periods = await getPricing();

  // À terme : ajouter un champ isHighSeason en BDD.
  // Pour l'instant, période haute saison connue :
  // du 26 juillet au 31 août.
  const highSeasonPeriod = periods.find(
    (period) =>
      period.startMonth === 7 &&
      period.startDay === 26 &&
      period.endMonth === 8 &&
      period.endDay === 31,
  );

  if (!highSeasonPeriod) {
    throw new AppError(
      "High season configuration is missing",
      500,
    );
  }

  let includesHighSeason = false;

  for (let timestamp = start; timestamp < end; timestamp += DAY_MS) {
    const date = new Date(timestamp).toISOString().slice(0, 10);

    if (isInPeriod(date, highSeasonPeriod)) {
      includesHighSeason = true;
      break;
    }
  }

  if (!includesHighSeason) {
  if (nights < 3) {
    throw new AppError("MIN_STAY_3_NIGHTS", 400);
  }

  return;
}

  const arrivalDay = new Date(start).getUTCDay();
  const departureDay = new Date(end).getUTCDay();

      if (
      nights < 7 ||
      nights % 7 !== 0 ||
      arrivalDay !== 6 ||
      departureDay !== 6
    ) {
      throw new AppError("HIGH_SEASON_7_NIGHTS", 400);
    }
};