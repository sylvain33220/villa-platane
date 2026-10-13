import { RowDataPacket } from "mysql2";
import type { PricingDetails } from "../services/reservation-pricing.service";
const parseNullableAmount = (
  value: string | number | null,
): number | null => {
  if (value === null) return null;

  const amount = Number(value);

  return Number.isFinite(amount) ? amount : null;
};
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

  currency: string | null;
  pricingStatus: ReservationPricingStatus;
  pricingDetails: PricingDetails | null;
  accommodationAmount: number | null;
  touristTaxAmount: number | null;
  extraAmount: number | null;
  totalAmount: number | null;

  notes: string | null;
  createdAt: string;
  updatedAt: string;
}
export type ReservationPricingStatus =
  | "calculated"
  | "manual";
export interface CreateReservationInput {
  startDate: string;
  endDate: string;
  guestFirstName: string;
  guestLastName: string;
  guestEmail: string;
  guestPhone?: string | null;

  adults: number;
  children?: number;

  status?: ReservationStatus;
  source?: ReservationSource;
  language?: ReservationLanguage;

  currency?: string;

  pricingStatus?: ReservationPricingStatus;
  pricingDetails?: PricingDetails | null;
  accommodationAmount?: number | null;
  touristTaxAmount?: number | null;
  extraAmount?: number | null;
  totalAmount?: number | null;

  notes?: string | null;
}

export interface UpdateReservationInput {
  startDate?: string;
  endDate?: string;
  guestFirstName?: string;
  guestLastName?: string;
  guestEmail?: string;
  guestPhone?: string | null;
  adults?: number;
  children?: number;
  status?: ReservationStatus;
  source?: ReservationSource;
  language?: ReservationLanguage;
  currency?: string;

  pricingStatus?: ReservationPricingStatus;
  pricingDetails?: PricingDetails | null;
  accommodationAmount?: number | null;
  touristTaxAmount?: number | null;
  extraAmount?: number | null;
  totalAmount?: number | null;

  notes?: string | null;
}

export interface ReservationRow extends RowDataPacket {
  id: number;
  public_id: string;
  start_date: string;
  end_date: string;
  guest_first_name: string;
  guest_last_name: string;
  guest_email: string;
  guest_phone: string | null;
  adults: number;
  children: number;
  status: ReservationStatus;
  source: ReservationSource;
  language?: ReservationLanguage;
  currency: string;
  pricing_status: ReservationPricingStatus;
  pricing_details: string | PricingDetails | null;
  accommodation_amount: string | number;
  tourist_tax_amount: string | number;
  extra_amount: string | number;
  total_amount: string | number;
  notes: string | null;
  created_at: string;
  updated_at: string;
  
}
const parsePricingDetails = (
  value: string | PricingDetails | null,
): PricingDetails | null => {
  if (value === null) return null;

  if (typeof value === "string") {
    try {
      return JSON.parse(value) as PricingDetails;
    } catch {
      return null;
    }
  }

  return value;
};
export const mapReservation = (
  row: ReservationRow,
): Reservation => ({
  id: row.id,
  publicId: row.public_id,
  startDate: row.start_date,
  endDate: row.end_date,
  guestFirstName: row.guest_first_name,
  guestLastName: row.guest_last_name,
  guestEmail: row.guest_email,
  guestPhone: row.guest_phone,
  adults: row.adults,
  children: row.children,
  status: row.status,
  source: row.source,
  language: row.language ?? "en",
  currency: row.currency,

  pricingStatus: row.pricing_status,
  pricingDetails: parsePricingDetails(row.pricing_details),
  accommodationAmount: parseNullableAmount(
  row.accommodation_amount,
  ),
  touristTaxAmount: parseNullableAmount(
    row.tourist_tax_amount,
  ),
  extraAmount: parseNullableAmount(
    row.extra_amount,
  ),
  totalAmount: parseNullableAmount(
    row.total_amount,
  ),

  notes: row.notes,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});
export const RESERVATION_STATUSES = [
  "pending",
  "confirmed",
  "cancelled",
] as const;

export type ReservationStatus = typeof RESERVATION_STATUSES[number];

export const RESERVATION_SOURCES = [
  "admin",
  "website",
] as const;

export type ReservationSource =
  (typeof RESERVATION_SOURCES)[number];

export interface CreatePublicReservationInput {
  startDate: string;
  endDate: string;
  guestFirstName: string;
  guestLastName: string;
  guestEmail: string;
  guestPhone?: string | null;
  adults: number;
  children?: number;
  notes?: string | null;
  language: ReservationLanguage;
  pricingDetails?: PricingDetails | null;
}

export const RESERVATION_LANGUAGES = [
  "fr",
  "en",
] as const;

export type ReservationLanguage =
  (typeof RESERVATION_LANGUAGES)[number];