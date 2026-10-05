import type { RequestHandler } from "express";

import { getPricing } from "../../services/pricings.service";

export const listPricing: RequestHandler = async (
  _req,
  res,
  next,
) => {
  try {
    const pricing = await getPricing();

    return res.status(200).json({
      pricing,
    });
  } catch (error) {
    return next(error);
  }
};
