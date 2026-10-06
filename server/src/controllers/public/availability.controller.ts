// src/controllers/public/availability.controller.ts

import type { RequestHandler } from "express";

import { getUnavailablePeriods } from "../../services/availability.service";

export const getPublicAvailability: RequestHandler = async (
  _req,
  res,
) => {
  const unavailablePeriods =
    await getUnavailablePeriods();

  res.status(200).json({
    status: "success",
    data: {
      unavailablePeriods,
    },
  });
};