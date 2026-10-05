import type { ResultSetHeader, ExecuteValues } from "mysql2";

import { db as database } from "../config/database";
import { AppError } from "../utils/AppError";
import type { PricingRateRow, PricingPeriodRow, UpdatePricingPeriodInput, UpdatePricingRateInput } from "../tools/pricings.tools";

export const getPricing = async () => {
  const [periods] = await database.execute<PricingPeriodRow[]>(
    `
      SELECT
        id,
        title_fr,
        title_en,
        start_month,
        start_day,
        end_month,
        end_day,
        base_guests,
        max_guests,
        extra_guest_fee_eur,
        extra_guest_fee_gbp,
        active,
        sort_order
      FROM pricing_periods
      WHERE active = 1
      ORDER BY sort_order ASC
    `,
  );

  const [rates] = await database.execute<PricingRateRow[]>(
    `
      SELECT
        id,
        pricing_period_id,
        nights,
        amount_eur,
        amount_gbp
      FROM pricing_rates
      ORDER BY nights ASC
    `,
  );

  return periods.map((period) => ({
    id: period.id,
    titleFr: period.title_fr,
    titleEn: period.title_en,
    startMonth: period.start_month,
    startDay: period.start_day,
    endMonth: period.end_month,
    endDay: period.end_day,
    baseGuests: period.base_guests,
    maxGuests: period.max_guests,
    extraGuestFeeEur:
      period.extra_guest_fee_eur === null
        ? null
        : Number(period.extra_guest_fee_eur),
    extraGuestFeeGbp:
      period.extra_guest_fee_gbp === null
        ? null
        : Number(period.extra_guest_fee_gbp),
    active: Boolean(period.active),
    sortOrder: period.sort_order,
    rates: rates
      .filter((rate) => rate.pricing_period_id === period.id)
      .map((rate) => ({
        id: rate.id,
        nights: rate.nights,
        amountEur:
          rate.amount_eur === null ? null : Number(rate.amount_eur),
        amountGbp:
          rate.amount_gbp === null ? null : Number(rate.amount_gbp),
      })),
  }));
};
export const mapPricingPeriod = (row: PricingPeriodRow) => ({
  id: row.id,
  titleFr: row.title_fr,
  titleEn: row.title_en,
  startMonth: row.start_month,
  startDay: row.start_day,
  endMonth: row.end_month,
  endDay: row.end_day,
  baseGuests: row.base_guests,
  maxGuests: row.max_guests,
  extraGuestFeeEur:
    row.extra_guest_fee_eur === null
      ? null
      : Number(row.extra_guest_fee_eur),
  extraGuestFeeGbp:
    row.extra_guest_fee_gbp === null
      ? null
      : Number(row.extra_guest_fee_gbp),
  active: Boolean(row.active),
  sortOrder: row.sort_order,
});
export const getPricingPeriodById = async (periodId: number) => {
  const [rows] = await database.execute<PricingPeriodRow[]>(
    `
      SELECT
        id,
        title_fr,
        title_en,
        start_month,
        start_day,
        end_month,
        end_day,
        base_guests,
        max_guests,
        extra_guest_fee_eur,
        extra_guest_fee_gbp,
        active,
        sort_order
      FROM pricing_periods
      WHERE id = ?
      LIMIT 1
    `,
    [periodId],
  );

  const period = rows[0];

  if (!period) {
    throw new AppError("Pricing period not found", 404);
  }

  return mapPricingPeriod(period);
};
export const updatePricingPeriod = async (
  periodId: number,
  updates: UpdatePricingPeriodInput,
) => {
  const fields: string[] = [];
  const values: ExecuteValues = [];

  if (updates.titleFr !== undefined) {
    fields.push("title_fr = ?");
    values.push(updates.titleFr);
  }

  if (updates.titleEn !== undefined) {
    fields.push("title_en = ?");
    values.push(updates.titleEn);
  }

  if (updates.startMonth !== undefined) {
    fields.push("start_month = ?");
    values.push(updates.startMonth);
  }

  if (updates.startDay !== undefined) {
    fields.push("start_day = ?");
    values.push(updates.startDay);
  }

  if (updates.endMonth !== undefined) {
    fields.push("end_month = ?");
    values.push(updates.endMonth);
  }

  if (updates.endDay !== undefined) {
    fields.push("end_day = ?");
    values.push(updates.endDay);
  }

  if (updates.baseGuests !== undefined) {
    fields.push("base_guests = ?");
    values.push(updates.baseGuests);
  }

  if (updates.maxGuests !== undefined) {
    fields.push("max_guests = ?");
    values.push(updates.maxGuests);
  }

  if (updates.extraGuestFeeEur !== undefined) {
    fields.push("extra_guest_fee_eur = ?");
    values.push(updates.extraGuestFeeEur);
  }

  if (updates.extraGuestFeeGbp !== undefined) {
    fields.push("extra_guest_fee_gbp = ?");
    values.push(updates.extraGuestFeeGbp);
  }

  if (updates.active !== undefined) {
    fields.push("active = ?");
    values.push(updates.active ? 1 : 0);
  }

  if (updates.sortOrder !== undefined) {
    fields.push("sort_order = ?");
    values.push(updates.sortOrder);
  }

  if (fields.length === 0) {
    throw new AppError("No fields to update", 400);
  }

  values.push(periodId);

  const [result] = await database.execute<ResultSetHeader>(
    `
      UPDATE pricing_periods
      SET ${fields.join(", ")}
      WHERE id = ?
    `,
    values,
  );

  if (result.affectedRows === 0) {
    throw new AppError("Pricing period not found", 404);
  }

  return getPricingPeriodById(periodId);
};
const mapPricingRate = (row: PricingRateRow) => ({
  id: row.id,
  pricingPeriodId: row.pricing_period_id,
  nights: row.nights,
  amountEur:
    row.amount_eur === null ? null : Number(row.amount_eur),
  amountGbp:
    row.amount_gbp === null ? null : Number(row.amount_gbp),
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export const getPricingRateById = async (rateId: number) => {
  const [rows] = await database.execute<PricingRateRow[]>(
    `
      SELECT
        id,
        pricing_period_id,
        nights,
        amount_eur,
        amount_gbp,
        created_at,
        updated_at
      FROM pricing_rates
      WHERE id = ?
      LIMIT 1
    `,
    [rateId],
  );

  const rate = rows[0];

  if (!rate) {
    throw new AppError("Pricing rate not found", 404);
  }

  return mapPricingRate(rate);
};
type SqlValue = string | number | null;

export const updatePricingRate = async (
  rateId: number,
  updates: UpdatePricingRateInput,
) => {
  const fields: string[] = [];
  const values: SqlValue[] = [];

  if (updates.nights !== undefined) {
    fields.push("nights = ?");
    values.push(updates.nights);
  }

  if (updates.amountEur !== undefined) {
    fields.push("amount_eur = ?");
    values.push(updates.amountEur);
  }

  if (updates.amountGbp !== undefined) {
    fields.push("amount_gbp = ?");
    values.push(updates.amountGbp);
  }

  if (fields.length === 0) {
    throw new AppError("No fields to update", 400);
  }

  values.push(rateId);

  const [result] = await database.execute<ResultSetHeader>(
    `
      UPDATE pricing_rates
      SET ${fields.join(", ")}
      WHERE id = ?
    `,
    values,
  );

  if (result.affectedRows === 0) {
    throw new AppError("Pricing rate not found", 404);
  }

  return getPricingRateById(rateId);
};