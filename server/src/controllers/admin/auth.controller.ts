import type { RequestHandler } from "express";

import { loginAdmin, getAuthenticatedAdmin } from "../../services/auth.service";
import { AppError } from "../../utils/AppError";

export const login: RequestHandler = async (req, res, next) => {
  try {
    const result = await loginAdmin(req.body);

    return res.status(200).json(result);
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