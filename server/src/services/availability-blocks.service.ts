// src/services/availability-blocks.service.ts

import { db as database } from "../config/database";
import { RowDataPacket, ResultSetHeader } from "mysql2";
import { AppError } from "../utils/AppError";

import type { PoolConnection } from "mysql2/promise";
import { normalizeReservationDate } from "../utils/reservation-date";
import { withTransaction } from "../utils/withTransaction";
import { lockReservationCalendar } from "../utils/reservation-lock";
export interface AvailabilityBlock {
  id: number;
  startDate: string;
  endDate: string;
  label: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAvailabilityBlockInput {
  startDate: string;
  endDate: string;
  label?: string | null;
  notes?: string | null;
}

export interface UpdateAvailabilityBlockInput {
  startDate?: string;
  endDate?: string;
  label?: string | null;
  notes?: string | null;
}

interface AvailabilityBlockRow extends RowDataPacket {
  id: number;
  start_date: string;
  end_date: string;
  label: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

const mapAvailabilityBlock = (
  row: AvailabilityBlockRow,
): AvailabilityBlock => ({
  id: row.id,
  startDate: row.start_date,
  endDate: row.end_date,
  label: row.label,
  notes: row.notes,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});
const validateBlockDates = (startDate: string, endDate: string): void => {
  const start = normalizeReservationDate(startDate);
  const end = normalizeReservationDate(endDate);

  if (end <= start) {
    throw new AppError("End date must be after start date", 400);
  }
};
const checkAvailabilityBlockConflicts = async (
  startDate: string,
  endDate: string,
  connection: PoolConnection,
  excludedBlockId?: number,
): Promise<void> => {
  // Une réservation confirmée bloque la période
  const [reservations] = await connection.execute<RowDataPacket[]>(
    `
        SELECT id
        FROM reservations
        WHERE status = 'confirmed'
          AND start_date < ?
          AND end_date > ?
        LIMIT 1
      `,
    [endDate, startDate],
  );

  if (reservations.length > 0) {
    throw new AppError("The selected period contains a confirmed booking", 409);
  }

  // Vérifier les autres blocages
  let query = `
    SELECT id
    FROM availability_blocks
    WHERE start_date < ?
      AND end_date > ?
  `;

  const params: Array<string | number> = [endDate, startDate];

  if (excludedBlockId !== undefined) {
    query += ` AND id != ?`;
    params.push(excludedBlockId);
  }

  query += ` LIMIT 1`;

  const [blocks] = await connection.execute<RowDataPacket[]>(query, params);

  if (blocks.length > 0) {
    throw new AppError("The selected period is already blocked", 409);
  }
};
export const getAvailabilityBlocks = async (): Promise<AvailabilityBlock[]> => {
  const [rows] = await database.execute<RowDataPacket[]>(
    `
      SELECT
        id,
        start_date,
        end_date,
        label,
        notes,
        created_at,
        updated_at
      FROM availability_blocks
      ORDER BY start_date ASC
    `,
  );

  const rowsTyped = rows as AvailabilityBlockRow[];

  return rowsTyped.map(mapAvailabilityBlock);
};

export const getAvailabilityBlockById = async (
  id: number,
  connection?: PoolConnection,
): Promise<AvailabilityBlock | null> => {
  const executor = connection ?? database;
  const [rows] = await executor.execute<RowDataPacket[]>(
    `
      SELECT
        id,
        start_date,
        end_date,
        label,
        notes,
        created_at,
        updated_at
      FROM availability_blocks
      WHERE id = ?
      LIMIT 1
    `,
    [id],
  );

  const row = (rows as AvailabilityBlockRow[])[0];

  return row ? mapAvailabilityBlock(row) : null;
};

export const createAvailabilityBlock = async (
  input: CreateAvailabilityBlockInput,
): Promise<AvailabilityBlock> => {
  const { startDate, endDate, label = null, notes = null } = input;

  validateBlockDates(startDate, endDate);

  return withTransaction(async (connection) => {
    await lockReservationCalendar(connection);

    await checkAvailabilityBlockConflicts(startDate, endDate, connection);

    const [result] = await connection.execute<ResultSetHeader>(
      `
          INSERT INTO availability_blocks (
            start_date,
            end_date,
            label,
            notes,
            created_at,
            updated_at
          )
          VALUES (?, ?, ?, ?, NOW(), NOW())
        `,
      [startDate, endDate, label, notes],
    );

    const createdBlock = await getAvailabilityBlockById(
      result.insertId,
      connection,
    );

    if (!createdBlock) {
      throw new AppError(
        "Failed to retrieve the created availability block",
        500,
      );
    }

    return createdBlock;
  });
};

export const updateAvailabilityBlock = async (
  id: number,
  input: UpdateAvailabilityBlockInput,
): Promise<AvailabilityBlock | null> => {
  return withTransaction(async (connection) => {
    await lockReservationCalendar(connection);

    const currentBlock = await getAvailabilityBlockById(id, connection);

    if (!currentBlock) {
      return null;
    }

    const startDate = input.startDate ?? currentBlock.startDate;

    const endDate = input.endDate ?? currentBlock.endDate;

    const label = input.label !== undefined ? input.label : currentBlock.label;

    const notes = input.notes !== undefined ? input.notes : currentBlock.notes;

    validateBlockDates(startDate, endDate);

    if (
      startDate !== currentBlock.startDate ||
      endDate !== currentBlock.endDate
    ) {
      await checkAvailabilityBlockConflicts(startDate, endDate, connection, id);
    }

    await connection.execute(
      `
        UPDATE availability_blocks
        SET
          start_date = ?,
          end_date = ?,
          label = ?,
          notes = ?,
          updated_at = NOW()
        WHERE id = ?
      `,
      [startDate, endDate, label, notes, id],
    );

    const updatedBlock = await getAvailabilityBlockById(id, connection);

    if (!updatedBlock) {
      throw new AppError("Failed to retrieve updated availability block", 500);
    }

    return updatedBlock;
  });
};

export const deleteAvailabilityBlock = async (id: number): Promise<boolean> => {
  return withTransaction(async (connection) => {
    await lockReservationCalendar(connection);

    const [result] = await connection.execute<ResultSetHeader>(
      `
          DELETE FROM availability_blocks
          WHERE id = ?
        `,
      [id],
    );

    return result.affectedRows > 0;
  });
};
