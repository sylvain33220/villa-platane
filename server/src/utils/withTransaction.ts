import type { PoolConnection } from "mysql2/promise";

import { db as database } from "../config/database";

export async function withTransaction<T>(
  callback: (connection: PoolConnection) => Promise<T>,
): Promise<T> {
  const connection = await database.getConnection();

  try {
    await connection.beginTransaction();

    const result = await callback(connection);

    await connection.commit();

    return result;
  } catch (error) {
    try {
      await connection.rollback();
    } catch (rollbackError) {
      console.error("Transaction rollback failed", rollbackError);
    }

    throw error;
  } finally {
    connection.release();
  }
}