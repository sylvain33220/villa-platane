import bcrypt from "bcrypt";
import type { RowDataPacket } from "mysql2";

import { db as database } from "../config/database";
import { AppError } from "../utils/AppError";
import { generateAccessToken } from "../utils/jwt";

interface AdminUserRow extends RowDataPacket {
  id: number;
  public_id: string;
  email: string;
  password_hash: string;
  role: string;
  is_active: number;
}

interface LoginInput {
  email: string;
  password: string;
}

export const loginAdmin = async ({ email, password }: LoginInput) => {
  const [rows] = await database.execute<AdminUserRow[]>(
    `
      SELECT
        id,
        public_id,
        email,
        password_hash,
        role,
        is_active
      FROM users
      WHERE email = ?
      LIMIT 1
    `,
    [email],
  );

  const user = rows[0];

  if (!user) {
    throw new AppError("Invalid credentials", 401);
  }

  if (!user.is_active) {
    throw new AppError("Account disabled", 403);
  }

  if (user.role !== "admin") {
    throw new AppError("Access denied", 403);
  }

  const passwordMatches = await bcrypt.compare(
    password,
    user.password_hash,
  );

  if (!passwordMatches) {
    throw new AppError("Invalid credentials", 401);
  }

  const accessToken = generateAccessToken({
    userId: user.id,
    role: user.role,
  });

  await database.execute(
    `
      UPDATE users
      SET last_login_at = NOW()
      WHERE id = ?
    `,
    [user.id],
  );

  return {
    accessToken,
    user: {
      publicId: user.public_id,
      email: user.email,
      role: user.role,
    },
  };
};
interface AuthenticatedUserRow extends RowDataPacket {
  public_id: string;
  email: string;
  role: string;
  is_active: number;
}

export const getAuthenticatedAdmin = async (userId: number) => {
  const [rows] = await database.execute<AuthenticatedUserRow[]>(
    `
      SELECT
        public_id,
        email,
        role,
        is_active
      FROM users
      WHERE id = ?
      LIMIT 1
    `,
    [userId],
  );

  const user = rows[0];

  if (!user) {
    throw new AppError("User not found", 404);
  }

  if (!user.is_active) {
    throw new AppError("Account disabled", 403);
  }

  if (user.role !== "admin") {
    throw new AppError("Access denied", 403);
  }

  return {
    publicId: user.public_id,
    email: user.email,
    role: user.role,
  };
};