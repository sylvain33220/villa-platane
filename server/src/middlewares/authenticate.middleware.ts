import type { RequestHandler } from "express";
import {
  JsonWebTokenError,
  TokenExpiredError,
} from "jsonwebtoken";
import { AUTH_COOKIE_NAME } from "../config/auth-cookie";
import { AppError } from "../utils/AppError";
import { verifyAccessToken } from "../utils/jwt";

export const authenticate: RequestHandler = (req, _res, next) => {
    console.log("COOKIE HEADER:", req.headers.cookie);
  console.log("PARSED COOKIES:", Object.keys(req.cookies ?? {}));
  console.log("COOKIE NAME:", AUTH_COOKIE_NAME);
  const token = req.cookies?.[AUTH_COOKIE_NAME];

  if (typeof token !== "string" || !token) {
    return next(new AppError("Authentication required", 401));
  }

  try {
    req.user = verifyAccessToken(token);

    return next();
  } catch (error) {
    if (error instanceof TokenExpiredError) {
      return next(new AppError("Token expired", 401));
    }

    if (error instanceof JsonWebTokenError) {
      return next(new AppError("Invalid token", 401));
    }

    return next(error);
  }
};