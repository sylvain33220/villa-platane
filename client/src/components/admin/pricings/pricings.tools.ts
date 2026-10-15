export type RateDraft = {
  id: number;
  nights: number;
  amountEur: string;
  amountGbp: string;
};

export const toInput = (value: number | null): string =>
  value === null ? "" : String(value);

export const toNullableNumber = (value: string): number | null =>
  value.trim() === "" ? null : Number(value);

export const isValidAmount = (value: string): boolean =>
  value.trim() === "" || (Number.isFinite(Number(value)) && Number(value) >= 0);
