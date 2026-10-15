export interface PricingRate {
  id: number;
  nights: number;
  amountEur: number | null;
  amountGbp: number | null;
}

export interface PricingPeriod {
  id: number;
  titleFr: string;
  titleEn: string;

  startMonth: number | null;
  startDay: number | null;
  endMonth: number | null;
  endDay: number | null;

  baseGuests: number | null;
  maxGuests: number | null;

  extraGuestFeeEur: number | null;
  extraGuestFeeGbp: number | null;

  active: boolean;
  sortOrder: number;

  rates: PricingRate[];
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
}

export interface AdminPricingListResponse {
  pricing: PricingPeriod[];
}
