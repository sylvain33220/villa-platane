export interface PricingRate {
  id: number;
  nights: number;
  amountEur: number;
  amountGbp: number;
}

export interface PricingPeriod {
  id: number;
  titleFr: string;
  titleEn: string;
  startMonth: number;
  startDay: number;
  endMonth: number;
  endDay: number;
  baseGuests: number | null;
  maxGuests: number;
  extraGuestFeeEur: number | null;
  extraGuestFeeGbp: number | null;
  active: boolean;
  sortOrder: number;
  rates: PricingRate[];
}

export interface PricingListResponse {
  pricing: PricingPeriod[];
}