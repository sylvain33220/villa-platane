import type { CookieOptions } from "express";

export const AUTH_COOKIE_NAME = "villa_admin_session";

export const authCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
  path: "/api",
};