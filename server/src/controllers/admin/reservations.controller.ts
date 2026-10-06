// src/controllers/admin/reservations.controller.ts

import type { RequestHandler } from "express";

import {
  createReservation,
  deleteReservation,
  getReservationByPublicId,
  getReservations,
  updateReservation,
} from "../../services/reservations.service";

import { AppError } from "../../utils/AppError";

const getReservationPublicId = (value: string): string => {
  const publicId = value?.trim();

  if (!publicId) {
    throw new AppError("Invalid reservation public id", 400);
  }

  return publicId;
};

export const getAllReservations: RequestHandler = async (
  _req,
  res,
) => {
  const reservations = await getReservations();

  res.status(200).json({
    status: "success",
    data: {
      reservations,
    },
  });
};

export const getReservation: RequestHandler = async (
  req,
  res,
) => {
  const publicId = getReservationPublicId(
    Array.isArray(req.params.publicId) ? req.params.publicId[0] : req.params.publicId,
  );

  const reservation =
    await getReservationByPublicId(publicId);

  if (!reservation) {
    throw new AppError(
      "Reservation not found",
      404,
    );
  }

  res.status(200).json({
    status: "success",
    data: {
      reservation,
    },
  });
};

export const createReservationHandler: RequestHandler = async (
  req,
  res,
) => {
  const reservation = await createReservation(
    req.body,
  );

  res.status(201).json({
    status: "success",
    data: {
      reservation,
    },
  });
};

export const updateReservationHandler: RequestHandler = async (
  req,
  res,
) => {
  const publicId = getReservationPublicId(
    Array.isArray(req.params.publicId) ? req.params.publicId[0] : req.params.publicId,
  );

  const reservation = await updateReservation(
    publicId,
    req.body,
  );

  if (!reservation) {
    throw new AppError(
      "Reservation not found",
      404,
    );
  }

  res.status(200).json({
    status: "success",
    data: {
      reservation,
    },
  });
};

export const deleteReservationHandler: RequestHandler = async (
  req,
  res,
) => {
  const publicId = getReservationPublicId(
    Array.isArray(req.params.publicId) ? req.params.publicId[0] : req.params.publicId,
  );

  const deleted = await deleteReservation(publicId);

  if (!deleted) {
    throw new AppError(
      "Reservation not found",
      404,
    );
  }

  res.status(204).send();
};