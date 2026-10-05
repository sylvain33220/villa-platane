import type { RequestHandler } from "express";

import {
  getPricing,
  getPricingRateById,
  getPricingPeriodById,
  updatePricingPeriod,
  updatePricingRate,
} from "../../services/pricings.service";
import { AppError } from "../../utils/AppError";

const getPeriodId = (value: string) => {
  const periodId = Number(value);

  if (!Number.isInteger(periodId) || periodId <= 0) {
    throw new AppError("Invalid pricing period id", 400);
  }

  return periodId;
};

const getRateId = (value: string) => {
  const rateId = Number(value);

  if (!Number.isInteger(rateId) || rateId <= 0) {
    throw new AppError("Invalid pricing rate id", 400);
  }

  return rateId;
};

export const patchPricingPeriod: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const periodId = getPeriodId(Array.isArray(req.params.periodId) ? req.params.periodId[0] : req.params.periodId);

    const period = await updatePricingPeriod(
      periodId,
      req.body,
    );
console.log("period", period);
    return res.status(200).json({
      period,
    });
  } catch (error) {
    return next(error);
  }
};

export const getPricingPeriod: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const periodId = getPeriodId(Array.isArray(req.params.periodId) ? req.params.periodId[0] : req.params.periodId);

    const period = await getPricingPeriodById(periodId);

    return res.status(200).json({
      period,
    });
  } catch (error) {
    return next(error);
  }
};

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
export const getPricingRate: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const rateId = getRateId(Array.isArray(req.params.rateId) ? req.params.rateId[0] : req.params.rateId);

    const rate = await getPricingRateById(rateId);

    return res.status(200).json({
      rate,
    });
  } catch (error) {
    return next(error);
  }
};

export const patchPricingRate: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const rateId = getRateId(Array.isArray(req.params.rateId) ? req.params.rateId[0] : req.params.rateId);

    const rate = await updatePricingRate(
      rateId,
      req.body,
    );

    return res.status(200).json({
      rate,
    });
  } catch (error) {
    return next(error);
  }
};