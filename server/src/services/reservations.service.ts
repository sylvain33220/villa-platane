// src/services/reservations.service.ts

import { randomUUID } from "crypto";

import { RowDataPacket } from "mysql2";

import { db as database } from "../config/database";
import { AppError } from "../utils/AppError";
import type {
  ReservationRow,
  CreateReservationInput,
  UpdateReservationInput,
  Reservation,
  ReservationStatus,
  CreatePublicReservationInput,
} from "../tools/reservations.tools";
import { mapReservation } from "../tools/reservations.tools";
import { createPaymentForConfirmedReservation } from "./payments.service";
import { notifyNewReservation } from "./notifications.service";
const BLOCKING_RESERVATION_STATUSES: ReservationStatus[] = [
  "pending",
  "confirmed",
];
const validateReservationDates = (
  startDate: string,
  endDate: string,
): void => {
  if (new Date(endDate) <= new Date(startDate)) {
    throw new AppError(
      "End date must be after start date",
      400,
    );
  }
};

const checkAvailabilityBlockConflict = async (
  startDate: string,
  endDate: string,
): Promise<void> => {
  const [rows] = await database.execute<RowDataPacket[]>(
    `
      SELECT id
      FROM availability_blocks
      WHERE start_date < ?
        AND end_date > ?
      LIMIT 1
    `,
    [endDate, startDate],
  );

  if (rows.length > 0) {
    throw new AppError(
      "The selected period is blocked",
      409,
    );
  }
};
const checkReservationConflict = async (
  startDate: string,
  endDate: string,
  excludedPublicId?: string,
): Promise<void> => {
  const params: Array<string> = [
    endDate,
    startDate,
    ...BLOCKING_RESERVATION_STATUSES,
  ];

  let query = `
    SELECT id
    FROM reservations
    WHERE start_date < ?
      AND end_date > ?
      AND status IN (?, ?)
  `;

  if (excludedPublicId) {
    query += `
      AND public_id != ?
    `;

    params.push(excludedPublicId);
  }

  query += `
    LIMIT 1
  `;

  const [rows] = await database.execute<RowDataPacket[]>(
    query,
    params,
  );

  if (rows.length > 0) {
    throw new AppError(
      "The selected period is already reserved",
      409,
    );
  }
};
export const getReservations = async (): Promise<Reservation[]> => {
  const [rows] = await database.execute<RowDataPacket[]>(
    `
      SELECT
        id,
        public_id,
        start_date,
        end_date,
        guest_first_name,
        guest_last_name,
        guest_email,
        guest_phone,
        adults,
        children,
        status,
        source,
        language,
        currency,
        accommodation_amount,
        tourist_tax_amount,
        extra_amount,
        total_amount,
        notes,
        created_at,
        updated_at
      FROM reservations
      ORDER BY start_date DESC
    `,
  );

  return (rows as ReservationRow[]).map(mapReservation);
};

export const getReservationByPublicId = async (
  publicId: string,
): Promise<Reservation | null> => {
  const [rows] = await database.execute<RowDataPacket[]>(
    `
      SELECT
        id,
        public_id,
        start_date,
        end_date,
        guest_first_name,
        guest_last_name,
        guest_email,
        guest_phone,
        adults,
        children,
        status,
        source,
        language
        currency,
        accommodation_amount,
        tourist_tax_amount,
        extra_amount,
        total_amount,
        notes,
        created_at,
        updated_at
      FROM reservations
      WHERE public_id = ?
      LIMIT 1
    `,
    [publicId],
  );

  const row = (rows as ReservationRow[])[0];

  return row ? mapReservation(row) : null;
};

export const createReservation = async (
  input: CreateReservationInput,
): Promise<Reservation> => {
  const {
    startDate,
    endDate,
    guestFirstName,
    guestLastName,
    guestEmail,
    guestPhone = null,
    adults,
    children = 0,
    status = "confirmed",
    source = "admin",
    language = "en",
    currency = "EUR",
    accommodationAmount = 0,
    touristTaxAmount = 0,
    extraAmount = 0,
    notes = null,
  } = input;

  validateReservationDates(startDate, endDate);

  await checkAvailabilityBlockConflict(
    startDate,
    endDate,
  );
  await checkReservationConflict(
    startDate,
    endDate,
  );
  const totalAmount =
    input.totalAmount ??
    accommodationAmount +
      touristTaxAmount +
      extraAmount;

  const publicId = randomUUID();

  await database.execute(
    `
      INSERT INTO reservations (
        public_id,
        start_date,
        end_date,
        guest_first_name,
        guest_last_name,
        guest_email,
        guest_phone,
        adults,
        children,
        status,
        source,
        language,
        currency,
        accommodation_amount,
        tourist_tax_amount,
        extra_amount,
        total_amount,
        notes,
        created_at,
        updated_at
      )
      VALUES (
        ?, ?, ?, ?, ?, ?, ?, ?, ?,?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW()
      )
    `,
    [
      publicId,
      startDate,
      endDate,
      guestFirstName,
      guestLastName,
      guestEmail,
      guestPhone,
      adults,
      children,
      status,
      source,
      language,
      currency,
      accommodationAmount,
      touristTaxAmount,
      extraAmount,
      totalAmount,
      notes,
    ],
  );

  const createdReservation =
    await getReservationByPublicId(publicId);

  if (!createdReservation) {
    throw new AppError(
      "Failed to retrieve created reservation",
      500,
    );
  }

  return createdReservation;
};

export const updateReservation = async (
  publicId: string,
  input: UpdateReservationInput,
): Promise<Reservation | null> => {
  const currentReservation =
    await getReservationByPublicId(publicId);

  if (!currentReservation) {
    return null;
  }
  
  const startDate =
    input.startDate ?? currentReservation.startDate;

  const endDate =
    input.endDate ?? currentReservation.endDate;

  const status =
    input.status ?? currentReservation.status;
  const wasConfirmed =
  currentReservation.status === "confirmed";

  const becomesConfirmed =
  status === "confirmed";

  validateReservationDates(startDate, endDate);

  if (
    input.startDate !== undefined ||
    input.endDate !== undefined ||
    input.status !== undefined
  ) {
    await checkAvailabilityBlockConflict(
      startDate,
      endDate,
    );
    if (
    status === "pending" ||
    status === "confirmed"
  ) {
    await checkReservationConflict(
      startDate,
      endDate,
      publicId,
    );
  }
  }

  const guestFirstName =
    input.guestFirstName ??
    currentReservation.guestFirstName;

  const guestLastName =
    input.guestLastName ??
    currentReservation.guestLastName;

  const guestEmail =
    input.guestEmail ??
    currentReservation.guestEmail;

  const guestPhone =
    input.guestPhone !== undefined
      ? input.guestPhone
      : currentReservation.guestPhone;

  const adults =
    input.adults ?? currentReservation.adults;

  const children =
    input.children ?? currentReservation.children;

 

  const source =
    input.source !== undefined
      ? input.source
      : currentReservation.source;

  const currency =
    input.currency ?? currentReservation.currency;

  const accommodationAmount =
    input.accommodationAmount ??
    currentReservation.accommodationAmount;

  const touristTaxAmount =
    input.touristTaxAmount ??
    currentReservation.touristTaxAmount;

  const extraAmount =
    input.extraAmount ??
    currentReservation.extraAmount;

  const totalAmount =
    input.totalAmount ??
    accommodationAmount +
      touristTaxAmount +
      extraAmount;

  const notes =
    input.notes !== undefined
      ? input.notes
      : currentReservation.notes;

  await database.execute(
    `
      UPDATE reservations
      SET
        start_date = ?,
        end_date = ?,
        guest_first_name = ?,
        guest_last_name = ?,
        guest_email = ?,
        guest_phone = ?,
        adults = ?,
        children = ?,
        status = ?,
        source = ?,
        currency = ?,
        accommodation_amount = ?,
        tourist_tax_amount = ?,
        extra_amount = ?,
        total_amount = ?,
        notes = ?,
        updated_at = NOW()
      WHERE public_id = ?
    `,
    [
      startDate,
      endDate,
      guestFirstName,
      guestLastName,
      guestEmail,
      guestPhone,
      adults,
      children,
      status,
      source,
      currency,
      accommodationAmount,
      touristTaxAmount,
      extraAmount,
      totalAmount,
      notes,
      publicId,
    ],
  );
  const updatedReservation =
  await getReservationByPublicId(publicId);

    if (!updatedReservation) {
      throw new AppError(
        "Failed to retrieve updated reservation",
        500,
      );
    }

    if (!wasConfirmed && becomesConfirmed) {
      await createPaymentForConfirmedReservation(
        updatedReservation.id,
        updatedReservation.totalAmount,
        updatedReservation.currency,
      );
    }

    return updatedReservation;
};

export const deleteReservation = async (
  publicId: string,
): Promise<boolean> => {
  const [result] = await database.execute(
    `
      DELETE FROM reservations
      WHERE public_id = ?
    `,
    [publicId],
  );

  return (
    result as {
      affectedRows: number;
    }
  ).affectedRows > 0;
};
export const createPublicReservation = async (
  input: CreatePublicReservationInput,
): Promise<Reservation> => {
  const reservation = await createReservation({
    ...input,
    status: "pending",
    source: "website",
    language: input.language,
    currency: "EUR",
    accommodationAmount: 0,
    touristTaxAmount: 0,
    extraAmount: 0,
    totalAmount: 0,
  });

  try {
    await notifyNewReservation(reservation);
  } catch (error) {
    console.error(
      "Failed to send new reservation notification:",
      error,
    );
  }

  return reservation;
};