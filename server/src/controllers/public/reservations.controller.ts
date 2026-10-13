// src/controllers/public/reservations.controller.ts

import type { RequestHandler } from "express";

import { createPublicReservation } from "../../services/reservations.service";
import { calculateReservationPricing } from "../../services/reservation-pricing.service";
import { validatePublicReservationRules } from "../../services/reservation-rules.service";
// import { checkPublicReservationAvailability } from "../../services/reservations.service";
export const createPublicReservationHandler: RequestHandler = async (
  req,
  res,
) => {
  const reservation = await createPublicReservation(req.body);

  res.status(201).json({
    status: "success",
    data: {
      reservation: {
        publicId: reservation.publicId,
        startDate: reservation.startDate,
        endDate: reservation.endDate,
        status: reservation.status,
        language: reservation.language,
        currency: reservation.currency,
        pricingStatus: reservation.pricingStatus,
        accommodationAmount: reservation.accommodationAmount,
        touristTaxAmount: reservation.touristTaxAmount,
        extraAmount: reservation.extraAmount,
        totalAmount: reservation.totalAmount,
      },
    },
  });
};
export const getPublicReservationQuoteHandler: RequestHandler = async (
  req,
  res,
) => {
  const { startDate, endDate, adults, children = 0 } = req.body;

  // Même règles de séjour que pour une réservation réelle
  await validatePublicReservationRules({
    startDate,
    endDate,
  });

  const quote = await calculateReservationPricing({
    startDate,
    endDate,
    adults,
    children,
  });

  res.status(200).json({
    status: "success",
    data: {
      quote,
    },
  });
};