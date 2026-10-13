// src/services/payments.service.ts

import { randomUUID } from "crypto";
import {
  ResultSetHeader,
  RowDataPacket,
} from "mysql2";
import type { PoolConnection } from "mysql2/promise";
import { db as database } from "../config/database";
import { AppError } from "../utils/AppError";

import { Payment, CreatePaymentInput, UpdatePaymentInput, PaymentRow, mapPayment } from "../tools/payments.tools";

export const getPayments = async (): Promise<Payment[]> => {
  const [rows] = await database.execute<RowDataPacket[]>(
    `
      SELECT
        id,
        public_id,
        reservation_id,
        provider,
        provider_payment_id,
        payment_type,
        status,
        currency,
        amount,
        paid_at,
        refunded_at,
        created_at,
        updated_at
      FROM payments
      ORDER BY created_at DESC
    `,
  );

  return (rows as PaymentRow[]).map(mapPayment);
};

export const getPaymentByPublicId = async (
  publicId: string,
  connection?: PoolConnection,
): Promise<Payment | null> => {
  const executor = connection ?? database;
  const [rows] = await executor.execute<RowDataPacket[]>(
    `
      SELECT
        id,
        public_id,
        reservation_id,
        provider,
        provider_payment_id,
        payment_type,
        status,
        currency,
        amount,
        paid_at,
        refunded_at,
        created_at,
        updated_at
      FROM payments
      WHERE public_id = ?
      LIMIT 1
    `,
    [publicId],
  );

  const row = (rows as PaymentRow[])[0];

  return row ? mapPayment(row) : null;
};

export const getPaymentsByReservationId = async (
  reservationId: number,
): Promise<Payment[]> => {
  const [rows] = await database.execute<RowDataPacket[]>(
    `
      SELECT
        id,
        public_id,
        reservation_id,
        provider,
        provider_payment_id,
        payment_type,
        status,
        currency,
        amount,
        paid_at,
        refunded_at,
        created_at,
        updated_at
      FROM payments
      WHERE reservation_id = ?
      ORDER BY created_at DESC
    `,
    [reservationId],
  );

  return (rows as PaymentRow[]).map(mapPayment);
};

export const createPayment = async (
  input: CreatePaymentInput,
  connection?: PoolConnection,
): Promise<Payment> => {
  const executor = connection ?? database;
  const {
    reservationId,
    provider = "manual",
    providerPaymentId = null,
    paymentType = "bank_transfer",
    status = "pending",
    currency = "EUR",
    amount,
    paidAt = null,
    refundedAt = null,
  } = input;

  const publicId = randomUUID();

  const [result] = await executor.execute<ResultSetHeader>(
    `
      INSERT INTO payments (
        public_id,
        reservation_id,
        provider,
        provider_payment_id,
        payment_type,
        status,
        currency,
        amount,
        paid_at,
        refunded_at,
        created_at,
        updated_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
    `,
    [
      publicId,
      reservationId,
      provider,
      providerPaymentId,
      paymentType,
      status,
      currency,
      amount,
      paidAt,
      refundedAt,
    ],
  );

  if (result.affectedRows !== 1) {
    throw new AppError(
      "Failed to create payment",
      500,
    );
  }

  const payment =
    await getPaymentByPublicId(publicId, connection);

  if (!payment) {
    throw new AppError(
      "Failed to retrieve created payment",
      500,
    );
  }

  return payment;
};

export const updatePayment = async (
  publicId: string,
  input: UpdatePaymentInput,
): Promise<Payment | null> => {
  const currentPayment =
    await getPaymentByPublicId(publicId);

  if (!currentPayment) {
    return null;
  }

  const provider =
    input.provider ?? currentPayment.provider;

  const providerPaymentId =
    input.providerPaymentId !== undefined
      ? input.providerPaymentId
      : currentPayment.providerPaymentId;

  const paymentType =
    input.paymentType ??
    currentPayment.paymentType;

  const status =
    input.status ?? currentPayment.status;

  const currency =
    input.currency ?? currentPayment.currency;

  const amount =
    input.amount ?? currentPayment.amount;

  let paidAt =
    input.paidAt !== undefined
      ? input.paidAt
      : currentPayment.paidAt;

  let refundedAt =
    input.refundedAt !== undefined
      ? input.refundedAt
      : currentPayment.refundedAt;

  if (
    status === "paid" &&
    !paidAt
  ) {
    paidAt = new Date()
      .toISOString()
      .slice(0, 19)
      .replace("T", " ");
  }

  if (
    status === "refunded" &&
    !refundedAt
  ) {
    refundedAt = new Date()
      .toISOString()
      .slice(0, 19)
      .replace("T", " ");
  }

  await database.execute(
    `
      UPDATE payments
      SET
        provider = ?,
        provider_payment_id = ?,
        payment_type = ?,
        status = ?,
        currency = ?,
        amount = ?,
        paid_at = ?,
        refunded_at = ?,
        updated_at = NOW()
      WHERE public_id = ?
    `,
    [
      provider,
      providerPaymentId,
      paymentType,
      status,
      currency,
      amount,
      paidAt,
      refundedAt,
      publicId,
    ],
  );

  return getPaymentByPublicId(publicId);
};

export const deletePayment = async (
  publicId: string,
): Promise<boolean> => {
  const [result] = await database.execute<ResultSetHeader>(
    `
      DELETE FROM payments
      WHERE public_id = ?
    `,
    [publicId],
  );

  return result.affectedRows > 0;
};
export const createPaymentForConfirmedReservation = async (
  reservationId: number,
  amount: number,
  currency: string,
  connection?: PoolConnection,
): Promise<Payment> => {
   const executor = connection ?? database;
  const [rows] = await executor.execute<RowDataPacket[]>(
    `
      SELECT
        id,
        public_id,
        reservation_id,
        provider,
        provider_payment_id,
        payment_type,
        status,
        currency,
        amount,
        paid_at,
        refunded_at,
        created_at,
        updated_at
      FROM payments
      WHERE reservation_id = ?
      LIMIT 1
    `,
    [reservationId],
  );

  const existingPayment = (rows as PaymentRow[])[0];

  if (existingPayment) {
    return mapPayment(existingPayment);
  }

  return createPayment({
    reservationId,
    provider: "manual",
    paymentType: "bank_transfer",
    status: "pending",
    currency,
    amount,
  }, connection);
  
};