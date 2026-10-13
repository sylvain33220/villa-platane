// src/validators/reservations.validator.ts

import Joi from "joi";

import {
  RESERVATION_LANGUAGES,
  RESERVATION_SOURCES,
  RESERVATION_STATUSES,
} from "../tools/reservations.tools";

const dateSchema = Joi.string()
  .pattern(/^\d{4}-\d{2}-\d{2}$/)
  .messages({
    "string.pattern.base":
      "Date must use YYYY-MM-DD format",
  });

const amountSchema = Joi.number()
  .precision(2)
  .min(0);

export const createReservationSchema = Joi.object({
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
    .max(65535)
    .required(),

  children: Joi.number()
    .integer()
    .min(0)
    .max(65535)
    .default(0),

  status: Joi.string()
    .valid(...RESERVATION_STATUSES)
    .default("confirmed"),

  language: Joi.string()
    .valid(...RESERVATION_LANGUAGES)
    .optional(),

  source: Joi.string()
    .valid(...RESERVATION_SOURCES)
    .default("admin"),

  currency: Joi.string()
    .trim()
    .uppercase()
    .length(3)
    .default("EUR"),

  accommodationAmount: amountSchema.default(0),

  touristTaxAmount: amountSchema.default(0),

  extraAmount: amountSchema.default(0),

  totalAmount: amountSchema.optional(),

  notes: Joi.string()
    .trim()
    .allow(null, "")
    .optional(),
});

export const updateReservationSchema = Joi.object({
  startDate: dateSchema.optional(),

  endDate: dateSchema.optional(),

  guestFirstName: Joi.string()
    .trim()
    .max(100)
    .optional(),

  guestLastName: Joi.string()
    .trim()
    .max(100)
    .optional(),

  guestEmail: Joi.string()
    .trim()
    .email()
    .max(191)
    .optional(),

  guestPhone: Joi.string()
    .trim()
    .max(50)
    .allow(null, "")
    .optional(),

  adults: Joi.number()
    .integer()
    .min(1)
    .max(65535)
    .optional(),

  children: Joi.number()
    .integer()
    .min(0)
    .max(65535)
    .optional(),

  status: Joi.string()
    .valid(...RESERVATION_STATUSES)
    .optional(),

  source: Joi.string()
    .valid(...RESERVATION_SOURCES)
    .optional(),

  currency: Joi.string()
    .trim()
    .uppercase()
    .length(3)
    .optional(),

  accommodationAmount: amountSchema.optional(),

  touristTaxAmount: amountSchema.optional(),

  extraAmount: amountSchema.optional(),

  totalAmount: amountSchema.optional(),

  notes: Joi.string()
    .trim()
    .allow(null, "")
    .optional(),
}).min(1);

