export type ReservationStatus =
  | "pending"
  | "confirmed"
  | "cancelled";

export interface PublicReservation {
  publicId: string;
  startDate: string;
  endDate: string;
  status: ReservationStatus;
  language: string;
}

export interface CreateReservationResponse {
  status: "success";
  data: {
    reservation: PublicReservation;
  };
}

export interface CreateReservationPayload {
  startDate: string;
  endDate: string;
  guestFirstName: string;
  guestLastName: string;
  guestEmail: string;
  guestPhone?: string | null;
  adults: number;
  children: number;
  notes?: string | null;
  language: "fr" | "en";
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

export interface ReservationQuoteInput {
  startDate: string;
  endDate: string;
  adults: number;
  children: number;
}

export interface ReservationQuoteResponse {
  status: "success";
  data: {
    quote: PricingQuote;
  };
}

export type QuoteErrorCode =
  | "MIN_STAY_3_NIGHTS"
  | "HIGH_SEASON_7_NIGHTS"
  | "UNKNOWN";