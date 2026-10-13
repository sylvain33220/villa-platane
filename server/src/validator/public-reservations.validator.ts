// src/validators/public-reservations.validator.ts

import Joi from "joi";
import { RESERVATION_LANGUAGES } from "../tools/reservations.tools";
const dateSchema = Joi.string()
  .pattern(/^\d{4}-\d{2}-\d{2}$/)
  .messages({
    "string.pattern.base": "Date must use YYYY-MM-DD format",
  });
export const createPublicReservationSchema = Joi.object({
  startDate: dateSchema.required(),
  endDate: dateSchema.required(),

  guestFirstName: Joi.string()
    .trim()
    .max(100)
    .required(),

  guestLastName: Joi.string()
    .trim()
    .max(100)
    .required(),

  guestEmail: Joi.string()
    .trim()
    .email()
    .max(191)
    .required(),

  guestPhone: Joi.string()
    .trim()
    .max(50)
    .allow(null, "")
    .optional(),

  adults: Joi.number()
    .integer()
    .min(1)
    .max(20)
    .required(),

  children: Joi.number()
    .integer()
    .min(0)
    .max(20)
    .default(0),

  notes: Joi.string()
    .trim()
    .allow(null, "")
    .optional(),
  language: Joi.string()
  .valid(...RESERVATION_LANGUAGES)
  .required(),
});
export const getPublicReservationQuoteSchema = Joi.object({
  startDate: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .required(),

  endDate: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .required(),

  adults: Joi.number()
    .integer()
    .min(1)
    .max(20)
    .required(),

  children: Joi.number()
    .integer()
    .min(0)
    .max(20)
    .default(0),
});