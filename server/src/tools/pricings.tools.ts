import { RowDataPacket } from "mysql2";

export interface PricingPeriodRow extends RowDataPacket {
  id: number;
  title_fr: string;
  title_en: string;
  start_month: number | null;
  start_day: number | null;
  end_month: number | null;
  end_day: number | null;
  base_guests: number | null;
  max_guests: number | null;
  extra_guest_fee_eur: string | null;
  extra_guest_fee_gbp: string | null;
  active: number;
  sort_order: number;
}

export interface PricingRateRow extends RowDataPacket {
  id: number;
  pricing_period_id: number;
  nights: number;
  amount_eur: string | null;
  amount_gbp: string | null;
}
export interface UpdatePricingRateInput {
  nights?: number;
  amountEur?: number | null;
  amountGbp?: number | null;
}
export interface UpdatePricingPeriodInput {
  titleFr?: string;
  titleEn?: string;
  startMonth?: number | null;
  startDay?: number | null;
  endMonth?: number | null;
  endDay?: number | null;
  baseGuests?: number | null;
  maxGuests?: number | null;
  extraGuestFeeEur?: number | null;
  extraGuestFeeGbp?: number | null;
  active?: boolean;
  sortOrder?: number;
  rates?: UpdatePricingRateInput[];
}
export interface UpdatePricingRateInput {
  nights?: number;
  amountEur?: number | null;
  amountGbp?: number | null;
}
export interface PricingRateRow extends RowDataPacket {
  id: number;
  pricing_period_id: number;
  nights: number;
  amount_eur: string | null;
  amount_gbp: string | null;
  created_at: Date;
  updated_at: Date;
}