// src/controllers/public/reservations.controller.ts

import type { RequestHandler } from "express";

import { createPublicReservation } from "../../services/reservations.service";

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
      },
    },
  });
};