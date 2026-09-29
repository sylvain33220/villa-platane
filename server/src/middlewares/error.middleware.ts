import type { ErrorRequestHandler } from "express";

import { AppError } from "../utils/AppError";
import { env } from "../config/env";

export const errorHandler: ErrorRequestHandler = (
  error,
  _req,
  res,
  _next,
) => {
  const statusCode =
    error instanceof AppError ? error.statusCode : 500;

  const message =
    error instanceof AppError
      ? error.message
      : "Internal server error";

  if (env.nodeEnv !== "production") {
    console.error(error);
  }

  res.status(statusCode).json({
    status: "error",
    message,
    ...(env.nodeEnv !== "production" && {
      stack: error instanceof Error ? error.stack : undefined,
    }),
  });
};