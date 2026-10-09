import type {
  UnavailablePeriod,
} from "../api/types/availability.types";

export function isDateUnavailable(
  date: string,
  periods: UnavailablePeriod[],
): boolean {
  return periods.some(
    (period) =>
      date >= period.startDate &&
      date < period.endDate,
  );
}

export function isRangeAvailable(
  arrival: string,
  departure: string,
  periods: UnavailablePeriod[],
): boolean {
  if (departure <= arrival) {
    return false;
  }

  return !periods.some(
    (period) =>
      arrival < period.endDate &&
      departure > period.startDate,
  );
}