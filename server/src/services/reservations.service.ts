// src/services/reservations.service.ts

import { randomUUID } from "crypto";

import { RowDataPacket } from "mysql2";
import type { ResultSetHeader } from "mysql2";
import { db as database } from "../config/database";
import type { PoolConnection } from "mysql2/promise";
import { AppError } from "../utils/AppError";
import type {
  ReservationRow,
  CreateReservationInput,
  UpdateReservationInput,
  Reservation,
  CreatePublicReservationInput,
} from "../tools/reservations.tools";
import { mapReservation } from "../tools/reservations.tools";
import { createPaymentForConfirmedReservation } from "./payments.service";
import { notifyNewReservation } from "./notifications.service";
import { calculateReservationPricing } from "./reservation-pricing.service";
import { validatePublicReservationRules } from "./reservation-rules.service";
import { withTransaction } from "../utils/withTransaction";
import { lockReservationCalendar } from "../utils/reservation-lock";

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
  connection?: PoolConnection,
): Promise<void> => {
  const executor = connection ?? database;
  const [rows] = await executor.execute<RowDataPacket[]>(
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
  connection?: PoolConnection,
): Promise<void> => {
  const executor = connection ?? database;
  const params: string[] = [
    endDate,
    startDate,
    "confirmed",
  ];

  let query = `
    SELECT id
    FROM reservations
    WHERE start_date < ?
      AND end_date > ?
      AND status = ?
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

  const [rows] = await executor.execute<RowDataPacket[]>(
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
        pricing_status,
        pricing_details,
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
  connection?: PoolConnection,
): Promise<Reservation | null> => {
  const executor = connection ?? database;
  const [rows] = await executor.execute<RowDataPacket[]>(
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
        pricing_status,
        pricing_details,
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
    pricingStatus = "manual",
    pricingDetails = null,
    accommodationAmount = null,
    touristTaxAmount = null,
    extraAmount = null,
    notes = null,
  } = input;

  // 1. Validation des dates
  validateReservationDates(startDate, endDate);

  // 2. Calcul des montants
  const calculatedTotal =
    accommodationAmount !== null &&
    touristTaxAmount !== null &&
    extraAmount !== null
      ? Math.round(
          (
            accommodationAmount +
            touristTaxAmount +
            extraAmount
          ) * 100,
        ) / 100
      : null;

  const totalAmount =
    input.totalAmount !== undefined
      ? input.totalAmount
      : calculatedTotal;

  // 3. Validation du prix avant insertion
  if (
    status === "confirmed" &&
    (
      totalAmount === null ||
      !Number.isFinite(totalAmount) ||
      totalAmount < 0 ||
      !currency
    )
  ) {
    throw new AppError(
      "A valid booking price is required before confirmation",
      400,
    );
  }

  if (
    pricingStatus === "calculated" &&
    (
      accommodationAmount === null ||
      touristTaxAmount === null ||
      extraAmount === null ||
      totalAmount === null
    )
  ) {
    throw new AppError(
      "Calculated pricing requires complete amounts",
      400,
    );
  }

  const publicId = randomUUID();

  // 4. Transaction MySQL
  await withTransaction(async (connection) => {
    // Verrou commun pour les opérations du calendrier
    await lockReservationCalendar(connection);

    // Vérification des conflits sous verrou
    if (status === "confirmed") {
      await checkAvailabilityBlockConflict(
        startDate,
        endDate,
        connection,
      );

      await checkReservationConflict(
        startDate,
        endDate,
        undefined,
        connection,
      );
    }

    // Insertion de la réservation
    const [result] =
      await connection.execute<ResultSetHeader>(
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
            pricing_status,
            pricing_details,
            accommodation_amount,
            tourist_tax_amount,
            extra_amount,
            total_amount,
            notes,
            created_at,
            updated_at
          )
          VALUES (
            ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
            ?, ?, ?, ?, ?, ?, ?, ?, ?,?,
            NOW(), NOW()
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
          pricingStatus,
          pricingDetails === null
            ? null
            : JSON.stringify(pricingDetails),
          accommodationAmount,
          touristTaxAmount,
          extraAmount,
          totalAmount,
          notes,
        ],
      );

    // Création du paiement dans la même transaction
    if (status === "confirmed") {
      if (totalAmount === null || !currency) {
        throw new AppError(
          "A valid booking price is required before confirmation",
          400,
        );
      }

      await createPaymentForConfirmedReservation(
        result.insertId,
        totalAmount,
        currency,
        connection,
      );
    }
  });

  // 5. Lecture après COMMIT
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
  return withTransaction(async (connection) => {
    // 1. Verrouiller le calendrier
    await lockReservationCalendar(connection);

    // 2. Relire la réservation sous verrou
    const currentReservation =
      await getReservationByPublicId(
        publicId,
        connection,
      );

    if (!currentReservation) {
      return null;
    }

    // 3. Dates et statut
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

    const datesChanged =
      startDate !== currentReservation.startDate ||
      endDate !== currentReservation.endDate;

    validateReservationDates(startDate, endDate);

    // 4. Vérification des conflits
    if (
      becomesConfirmed &&
      (!wasConfirmed || datesChanged)
    ) {
      await checkAvailabilityBlockConflict(
        startDate,
        endDate,
        connection,
      );

      await checkReservationConflict(
        startDate,
        endDate,
        publicId,
        connection,
      );
    }

    // 5. Informations du séjour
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
      input.source ?? currentReservation.source;

    const language =
      input.language ?? currentReservation.language;

    const currency =
      input.currency ??
      currentReservation.currency ??
      "EUR";

    // 6. Montants
    const accommodationAmount =
      input.accommodationAmount !== undefined
        ? input.accommodationAmount
        : currentReservation.accommodationAmount;

    const touristTaxAmount =
      input.touristTaxAmount !== undefined
        ? input.touristTaxAmount
        : currentReservation.touristTaxAmount;

    const extraAmount =
      input.extraAmount !== undefined
        ? input.extraAmount
        : currentReservation.extraAmount;

    const amountsChanged =
      input.accommodationAmount !== undefined ||
      input.touristTaxAmount !== undefined ||
      input.extraAmount !== undefined;

    const calculatedTotal =
      accommodationAmount !== null &&
      touristTaxAmount !== null &&
      extraAmount !== null
        ? Math.round(
            (
              accommodationAmount +
              touristTaxAmount +
              extraAmount
            ) * 100,
          ) / 100
        : null;

    const totalAmount =
      input.totalAmount !== undefined
        ? input.totalAmount
        : amountsChanged
          ? calculatedTotal
          : currentReservation.totalAmount;

    const pricingStatus =
      input.pricingStatus ??
      (amountsChanged ||
      input.totalAmount !== undefined
        ? "manual"
        : currentReservation.pricingStatus ?? "manual");

    const pricingDetails =
  input.pricingDetails !== undefined
    ? input.pricingDetails
    : amountsChanged ||
        input.totalAmount !== undefined ||
        datesChanged ||
        input.adults !== undefined ||
        input.children !== undefined
      ? null
      : currentReservation.pricingDetails;

    const notes =
      input.notes !== undefined
        ? input.notes
        : currentReservation.notes;

    // 7. Validations financières
    if (
      becomesConfirmed &&
      (
        totalAmount === null ||
        !Number.isFinite(totalAmount) ||
        totalAmount < 0 ||
        !currency
      )
    ) {
      throw new AppError(
        "A valid booking price is required before confirmation",
        400,
      );
    }

    if (
      pricingStatus === "calculated" &&
      (
        accommodationAmount === null ||
        touristTaxAmount === null ||
        extraAmount === null ||
        totalAmount === null
      )
    ) {
      throw new AppError(
        "Calculated pricing requires complete amounts",
        400,
      );
    }

    // 8. Mise à jour dans la transaction
    await connection.execute(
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
          language = ?,
          currency = ?,
          pricing_status = ?,
          pricing_details = ?,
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
        language,
        currency,
        pricingStatus,
        pricingDetails === null
          ? null
          : JSON.stringify(pricingDetails),
        accommodationAmount,
        touristTaxAmount,
        extraAmount,
        totalAmount,
        notes,
        publicId,
      ],
    );

    // 9. Paiement uniquement lors de la
    // première confirmation
    if (!wasConfirmed && becomesConfirmed) {
      if (totalAmount === null) {
        throw new AppError(
          "A valid booking price is required",
          400,
        );
      }

      await createPaymentForConfirmedReservation(
        currentReservation.id,
        totalAmount,
        currency,
        connection,
      );
    }

    // 10. Lecture dans la même transaction
    const updatedReservation =
      await getReservationByPublicId(
        publicId,
        connection,
      );

    if (!updatedReservation) {
      throw new AppError(
        "Failed to retrieve updated reservation",
        500,
      );
    }

    return updatedReservation;
  });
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
    await validatePublicReservationRules({
    startDate: input.startDate,
    endDate: input.endDate,
  });
  await checkAvailabilityBlockConflict(
  input.startDate,
  input.endDate,
);

await checkReservationConflict(
  input.startDate,
  input.endDate,
);
  const pricing = await calculateReservationPricing({
    startDate: input.startDate,
    endDate: input.endDate,
    adults: input.adults,
    children: input.children ?? 0,
    pricingDetails: input.pricingDetails,
  });

  const reservation = await createReservation({
    ...input,
    status: "pending",
    source: "website",
    language: input.language,
    currency: pricing.currency,
    pricingStatus: pricing.status,
    pricingDetails: pricing.pricingDetails,
    accommodationAmount: pricing.accommodationAmount,
    touristTaxAmount: pricing.touristTaxAmount,
    extraAmount:
      pricing.status === "calculated" ? 0 : null,
    totalAmount: pricing.totalAmount,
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