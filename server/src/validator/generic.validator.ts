import type { RequestHandler } from "express";
import type { ObjectSchema } from "joi";

import { AppError } from "../utils/AppError";

interface ValidateOptions {
  stripUnknown?: boolean;
  allowUnknown?: boolean;
}

export const validate =
  (
    schema: ObjectSchema,
    options: ValidateOptions = {},
  ): RequestHandler =>
  (req, _res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: options.stripUnknown ?? true,
      allowUnknown: options.allowUnknown ?? false,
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