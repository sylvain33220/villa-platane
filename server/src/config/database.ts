import mysql from "mysql2/promise";

import { env } from "./env";

export const db = mysql.createPool({
  host: env.database.host,
  port: env.database.port,
  user: env.database.user,
  password: env.database.password,
  database: env.database.name,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,

  charset: "utf8mb4",
  dateStrings: true,

});

export async function testDatabaseConnection(): Promise<void> {
  const connection = await db.getConnection();

  try {
    await connection.ping();
    console.log("✓ MySQL connection established");
  } finally {
    connection.release();
  }
}