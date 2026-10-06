// src/services/availability.service.ts

import { RowDataPacket } from "mysql2";

import { db as database } from "../config/database";

export interface UnavailablePeriod {
  startDate: string;
  endDate: string;
  type: "reservation" | "block";
}

interface UnavailablePeriodRow extends RowDataPacket {
  start_date: string;
  end_date: string;
  type: "reservation" | "block";
}

export const getUnavailablePeriods = async (): Promise<
  UnavailablePeriod[]
> => {
  const [rows] = await database.execute<RowDataPacket[]>(
    `
      SELECT
        start_date,
        end_date,
        'reservation' AS type
      FROM reservations
      WHERE status IN ('pending', 'confirmed')

      UNION ALL

      SELECT
        start_date,
        end_date,
        'block' AS type
      FROM availability_blocks

      ORDER BY start_date ASC
    `,
  );

  return (rows as UnavailablePeriodRow[]).map((row) => ({
    startDate: row.start_date,
    endDate: row.end_date,
    type: row.type,
  }));
};