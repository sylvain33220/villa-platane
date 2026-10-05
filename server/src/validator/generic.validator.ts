import type { RequestHandler } from "express";
import type { ObjectSchema } from "joi";

import { AppError } from "../utils/AppError";

export const validate =
  (schema: ObjectSchema): RequestHandler =>
  (req, _res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      return next(
        new AppError(
          error.details.map((detail) => detail.message).join(", "),
          400,
        ),
      );
    }

    req.body = value;

    return next();
  };