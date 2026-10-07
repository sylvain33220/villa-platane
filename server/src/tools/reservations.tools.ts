import { RowDataPacket } from "mysql2";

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
  currency: string;
  accommodationAmount: number;
  touristTaxAmount: number;
  extraAmount: number;
  totalAmount: number;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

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
  accommodationAmount?: number;
  touristTaxAmount?: number;
  extraAmount?: number;
  totalAmount?: number;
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
  accommodationAmount?: number;
  touristTaxAmount?: number;
  extraAmount?: number;
  totalAmount?: number;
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
  accommodation_amount: string | number;
  tourist_tax_amount: string | number;
  extra_amount: string | number;
  total_amount: string | number;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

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
  status: row.status as ReservationStatus,
  source: row.source as ReservationSource,
  language: row.language as ReservationLanguage,
  currency: row.currency,
  accommodationAmount: Number(row.accommodation_amount),
  touristTaxAmount: Number(row.tourist_tax_amount),
  extraAmount: Number(row.extra_amount),
  totalAmount: Number(row.total_amount),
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
}

export const RESERVATION_LANGUAGES = [
  "fr",
  "en",
] as const;

export type ReservationLanguage =
  (typeof RESERVATION_LANGUAGES)[number];