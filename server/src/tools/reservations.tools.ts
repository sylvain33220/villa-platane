import { RowDataPacket } from "mysql2";

export interface Reservation extends RowDataPacket {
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
  status: string;
  source: string | null;
  currency: string;
  accommodationAmount: number;
  touristTaxAmount: number;
  extraAmount: number;
  totalAmount: number;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface AvailabilityBlock extends RowDataPacket {
  id: number;
  startDate: string;
  endDate: string;
  label: string | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}
export const RESERVATION_STATUSES = [
  "pending",
  "confirmed",
  "cancelled",
] as const;