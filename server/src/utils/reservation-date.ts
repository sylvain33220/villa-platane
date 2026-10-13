import { AppError } from "./AppError";

export const normalizeReservationDate = (
  value: string | Date,
): string => {
  let date: string;

  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      throw new AppError("Invalid reservation date", 400);
    }

    date = value.toISOString().slice(0, 10);
  } else if (typeof value === "string") {
    date = value;
  } else {
    throw new AppError("Invalid reservation date", 400);
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new AppError("Invalid reservation date", 400);
  }

  const timestamp = Date.parse(`${date}T00:00:00Z`);

  if (
    !Number.isFinite(timestamp) ||
    new Date(timestamp).toISOString().slice(0, 10) !== date
  ) {
    throw new AppError("Invalid reservation date", 400);
  }

  return date;
};