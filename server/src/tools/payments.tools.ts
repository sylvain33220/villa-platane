import { RowDataPacket } from "mysql2";

export const PAYMENT_PROVIDERS = [
  "manual",
] as const;

export type PaymentProvider =
  (typeof PAYMENT_PROVIDERS)[number];

export const PAYMENT_TYPES = [
  "bank_transfer",
  "cash",
  "other",
] as const;

export type PaymentType =
  (typeof PAYMENT_TYPES)[number];

export const PAYMENT_STATUSES = [
  "pending",
  "paid",
  "refunded",
  "cancelled",
] as const;

export type PaymentStatus =
  (typeof PAYMENT_STATUSES)[number];

export interface Payment {
  id: number;
  publicId: string;
  reservationId: number;
  provider: PaymentProvider;
  providerPaymentId: string | null;
  paymentType: PaymentType;
  status: PaymentStatus;
  currency: string;
  amount: number;
  paidAt: string | null;
  refundedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePaymentInput {
  reservationId: number;
  provider?: PaymentProvider;
  providerPaymentId?: string | null;
  paymentType?: PaymentType;
  status?: PaymentStatus;
  currency?: string;
  amount: number;
  paidAt?: string | null;
  refundedAt?: string | null;
}

export interface UpdatePaymentInput {
  provider?: PaymentProvider;
  providerPaymentId?: string | null;
  paymentType?: PaymentType;
  status?: PaymentStatus;
  currency?: string;
  amount?: number;
  paidAt?: string | null;
  refundedAt?: string | null;
}

export interface PaymentRow extends RowDataPacket {
  id: number;
  public_id: string;
  reservation_id: number;
  provider: PaymentProvider;
  provider_payment_id: string | null;
  payment_type: PaymentType;
  status: PaymentStatus;
  currency: string;
  amount: string | number;
  paid_at: string | null;
  refunded_at: string | null;
  created_at: string;
  updated_at: string;
}

export const mapPayment = (
  row: PaymentRow,
): Payment => ({
  id: row.id,
  publicId: row.public_id,
  reservationId: row.reservation_id,
  provider: row.provider,
  providerPaymentId: row.provider_payment_id,
  paymentType: row.payment_type,
  status: row.status,
  currency: row.currency,
  amount: Number(row.amount),
  paidAt: row.paid_at,
  refundedAt: row.refunded_at,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});