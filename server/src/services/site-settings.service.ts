import type { RowDataPacket } from "mysql2";

import { db as database } from "../config/database";
import { AppError } from "../utils/AppError";

interface SiteSettingRow extends RowDataPacket {
  numeric_value: string | number | null;
}

export const getTouristTaxRate = async (): Promise<number> => {
  const [rows] = await database.execute<SiteSettingRow[]>(
    `
      SELECT numeric_value
      FROM site_settings
      WHERE setting_key = ?
      LIMIT 1
    `,
    ["tourist_tax"],
  );

  const setting = rows[0];

  if (!setting || setting.numeric_value === null) {
    throw new AppError(
      "Tourist tax rate is not configured",
      500,
    );
  }

  const rate = Number(setting.numeric_value);

  if (!Number.isFinite(rate) || rate < 0) {
    throw new AppError(
      "Invalid tourist tax rate configuration",
      500,
    );
  }

  return rate;
};