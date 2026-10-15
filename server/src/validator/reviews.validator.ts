import Joi from "joi";

export const createReviewSchema = Joi.object({
  name: Joi.string().trim().min(2).max(191).required(),

  title: Joi.string().trim().min(2).max(255).required(),

  content: Joi.string().trim().min(10).max(5000).required(),

  language: Joi.string().valid("fr", "en").allow(null).optional(),
});

export const updateReviewSchema = Joi.object({
  name: Joi.string().trim().min(2).max(191),

  title: Joi.string().trim().min(2).max(255),

  content: Joi.string().trim().min(10).max(5000),

  language: Joi.string().valid("fr", "en").allow(null),

  visible: Joi.boolean(),
}).min(1);

export const createAdminReviewSchema = createReviewSchema.keys({
  visible: Joi.boolean().optional(),
});