export type ReservationStatus =
  | "pending"
  | "confirmed"
  | "cancelled";

export type ReservationSource =
  | "admin"
  | "website";

export type ReservationLanguage = "fr" | "en";

export interface Reservation {
  id: number;
  publicId: string;
  startDate: string;
  endDate: string;

  guestFirstName: string;
  guestLastName: string;
  guestEmail: string;
  guestPhone: string | null;

  adults: number;
  children: number;

  status: ReservationStatus;
  source: ReservationSource;
  language: ReservationLanguage;

  pricingStatus: "calculated" | "manual";
  pricingDetails: PricingDetails | null;

  currency: string;
  accommodationAmount: number;
  touristTaxAmount: number;
  extraAmount: number;
  totalAmount: number;

  notes: string | null;

  createdAt: string;
  updatedAt: string;
}

export type CreateReservationInput = Omit<
  Reservation,
  "id" | "publicId" | "createdAt" | "updatedAt"
>;

export type UpdateReservationInput = Partial<
  Omit<
    Reservation,
    "id" | "publicId" | "createdAt" | "updatedAt" | "language"
  >
>;

export interface ReservationsResponse {
  status: "success";
  data: {
    reservations: Reservation[];
  };
}

export interface ReservationResponse {
  status: "success";
  data: {
    reservation: Reservation;
  };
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