import type { RequestHandler } from "express";

import {
  loginAdmin,
  getAuthenticatedAdmin,
} from "../../services/auth.service";
import {
  AUTH_COOKIE_NAME,
  authCookieOptions,
} from "../../config/auth-cookie";
import { AppError } from "../../utils/AppError";


export const login: RequestHandler = async (req, res, next) => {
  try {
    const { accessToken, user } = await loginAdmin(req.body);

    res.cookie(
      AUTH_COOKIE_NAME,
      accessToken,
      authCookieOptions,
    );

    return res.status(200).json({ user });
  } catch (error) {
    return next(error);
  }
};

export const me: RequestHandler = async (req, res, next) => {
  try {
    if (!req.user) {
      return next(new AppError("Authentication required", 401));
    }

    const user = await getAuthenticatedAdmin(req.user.userId);

    return res.status(200).json({
      user,
    });
  } catch (error) {
    return next(error);
  }
};

export const logout: RequestHandler = (_req, res) => {
  res.clearCookie(AUTH_COOKIE_NAME, authCookieOptions);

  return res.status(204).send();
};