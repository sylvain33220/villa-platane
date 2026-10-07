// src/validators/payments.validator.ts

import Joi from "joi";

import {
  PAYMENT_PROVIDERS,
  PAYMENT_STATUSES,
  PAYMENT_TYPES,
} from "../tools/payments.tools";

const amountSchema = Joi.number()
  .precision(2)
  .min(0);

const nullableDateTimeSchema = Joi.date()
  .iso()
  .allow(null);

export const createPaymentSchema = Joi.object({
  reservationId: Joi.number()
    .integer()
    .positive()
    .required(),

  provider: Joi.string()
    .valid(...PAYMENT_PROVIDERS)
    .default("manual"),

  providerPaymentId: Joi.string()
    .trim()
    .max(191)
    .allow(null, "")
    .optional(),

  paymentType: Joi.string()
    .valid(...PAYMENT_TYPES)
    .default("bank_transfer"),

  status: Joi.string()
    .valid(...PAYMENT_STATUSES)
    .default("pending"),

  currency: Joi.string()
    .trim()
    .uppercase()
    .length(3)
    .default("EUR"),

  amount: amountSchema.required(),

  paidAt: nullableDateTimeSchema.optional(),

  refundedAt: nullableDateTimeSchema.optional(),
});

export const updatePaymentSchema = Joi.object({
  provider: Joi.string()
    .valid(...PAYMENT_PROVIDERS)
    .optional(),

  providerPaymentId: Joi.string()
    .trim()
    .max(191)
    .allow(null, "")
    .optional(),

  paymentType: Joi.string()
    .valid(...PAYMENT_TYPES)
    .optional(),

  status: Joi.string()
    .valid(...PAYMENT_STATUSES)
    .optional(),

  currency: Joi.string()
    .trim()
    .uppercase()
    .length(3)
    .optional(),

  amount: amountSchema.optional(),

  paidAt: nullableDateTimeSchema.optional(),

  refundedAt: nullableDateTimeSchema.optional(),
}).min(1);