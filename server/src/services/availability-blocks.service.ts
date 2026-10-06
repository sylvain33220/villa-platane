// src/services/availability-blocks.service.ts

import { db as database } from "../config/database";
import { RowDataPacket } from "mysql2";
import { AppError } from "../utils/AppError";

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

export const getAvailabilityBlocks = async (): Promise<
  AvailabilityBlock[]
> => {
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
): Promise<AvailabilityBlock | null> => {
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
  const {
    startDate,
    endDate,
    label = null,
    notes = null,
  } = input;
  if (new Date(endDate) < new Date(startDate)) {
    throw new AppError(
      "End date cannot be before start date",
      400,
    );
  }
  const [result] = await database.execute(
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

  const insertId = (result as { insertId: number }).insertId;

  const createdBlock = await getAvailabilityBlockById(insertId);

  if (!createdBlock) {
    throw new AppError("Failed to retrieve the created availability block", 500);
  }

  return createdBlock;
};

export const updateAvailabilityBlock = async (
  id: number,
  input: UpdateAvailabilityBlockInput,
): Promise<AvailabilityBlock | null> => {
  const currentBlock = await getAvailabilityBlockById(id);

  if (!currentBlock) {
    return null;
  }

  const startDate = input.startDate ?? currentBlock.startDate;
  const endDate = input.endDate ?? currentBlock.endDate;
  if (new Date(endDate) < new Date(startDate)) {
    throw new AppError(
      "End date cannot be before start date",
      400,
    );
  }
  const label =
    input.label !== undefined ? input.label : currentBlock.label;
  const notes =
    input.notes !== undefined ? input.notes : currentBlock.notes;

  await database.execute(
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

  return getAvailabilityBlockById(id);
};

export const deleteAvailabilityBlock = async (
  id: number,
): Promise<boolean> => {
  const [result] = await database.execute(
    `
      DELETE FROM availability_blocks
      WHERE id = ?
    `,
    [id],
  );

  return (result as { affectedRows: number }).affectedRows > 0;
};