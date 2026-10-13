import type { PoolConnection } from "mysql2/promise";

export async function lockReservationCalendar(
  connection: PoolConnection,
): Promise<void> {
  await connection.execute(
    `
      SELECT id
      FROM reservation_locks
      WHERE id = 1
      FOR UPDATE
    `,
  );
}