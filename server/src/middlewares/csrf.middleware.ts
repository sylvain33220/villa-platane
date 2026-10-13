import type { RequestHandler } from "express";

import { env } from "../config/env";
import { AppError } from "../utils/AppError";

const allowedOrigin = new URL(env.clientUrl).origin;

const SAFE_METHODS = new Set([
  "GET",
  "HEAD",
  "OPTIONS",
]);

export const csrfProtection: RequestHandler = (
  req,
  _res,
  next,
) => {
  if (SAFE_METHODS.has(req.method)) {
    return next();
  }

  const origin = req.get("Origin");

  if (!origin || origin !== allowedOrigin) {
    return next(
      new AppError("Invalid request origin", 403),
    );
  }

  return next();
};