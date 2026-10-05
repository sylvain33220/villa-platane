import Joi from "joi";

export const updatePricingPeriodSchema = Joi.object({
  titleFr: Joi.string().trim().min(2).max(255),
  titleEn: Joi.string().trim().min(2).max(255),

  startMonth: Joi.number().integer().min(1).max(12).allow(null),
  startDay: Joi.number().integer().min(1).max(31).allow(null),
  endMonth: Joi.number().integer().min(1).max(12).allow(null),
  endDay: Joi.number().integer().min(1).max(31).allow(null),

  baseGuests: Joi.number().integer().min(1).allow(null),
  maxGuests: Joi.number().integer().min(1).allow(null),

  extraGuestFeeEur: Joi.number().precision(2).min(0).allow(null),
  extraGuestFeeGbp: Joi.number().precision(2).min(0).allow(null),

  active: Joi.boolean(),

  sortOrder: Joi.number().integer().min(0),
})
  .min(1)
  .custom((value, helpers) => {
    if (
      value.baseGuests != null &&
      value.maxGuests != null &&
      value.baseGuests > value.maxGuests
    ) {
      return helpers.message({
        custom:
          "\"baseGuests\" cannot be greater than \"maxGuests\"",
      });
    }

    return value;
  });

export const updatePricingRateSchema = Joi.object({
  nights: Joi.number().integer().min(1).max(365),

  amountEur: Joi.number()
    .precision(2)
    .min(0)
    .allow(null),

  amountGbp: Joi.number()
    .precision(2)
    .min(0)
    .allow(null),
}).min(1);