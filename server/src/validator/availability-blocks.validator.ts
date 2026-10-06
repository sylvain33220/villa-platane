// src/validators/availability-blocks.validator.ts

import Joi from "joi";

const dateSchema = Joi.date().iso();

export const createAvailabilityBlockSchema = Joi.object({
  startDate: dateSchema.required(),

  endDate: dateSchema
    .min(Joi.ref("startDate"))
    .required(),

  label: Joi.string()
    .trim()
    .max(191)
    .allow(null, "")
    .optional(),

  notes: Joi.string()
    .trim()
    .allow(null, "")
    .optional(),
});

export const updateAvailabilityBlockSchema = Joi.object({
  startDate: dateSchema.optional(),

  endDate: dateSchema.optional(),

  label: Joi.string()
    .trim()
    .max(191)
    .allow(null, "")
    .optional(),

  notes: Joi.string()
    .trim()
    .allow(null, "")
    .optional(),
}).min(1);