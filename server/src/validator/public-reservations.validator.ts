// src/validators/public-reservations.validator.ts

import Joi from "joi";
import { RESERVATION_LANGUAGES } from "../tools/reservations.tools";

export const createPublicReservationSchema = Joi.object({
  startDate: Joi.date()
    .iso()
    .required(),

  endDate: Joi.date()
    .iso()
    .greater(Joi.ref("startDate"))
    .required(),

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