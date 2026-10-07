// src/controllers/admin/payments.controller.ts

import type { RequestHandler } from "express";

import {
  createPayment,
  deletePayment,
  getPaymentByPublicId,
  getPayments,
  updatePayment,
} from "../../services/payments.service";

import { AppError } from "../../utils/AppError";

const getPaymentPublicId = (value: string): string => {
  const publicId = value?.trim();

  if (!publicId) {
    throw new AppError("Invalid payment public id", 400);
  }

  return publicId;
};

export const getAllPayments: RequestHandler = async (
  _req,
  res,
) => {
  const payments = await getPayments();

  res.status(200).json({
    status: "success",
    data: {
      payments,
    },
  });
};

export const getPayment: RequestHandler = async (
  req,
  res,
) => {
  const publicId = getPaymentPublicId(
    Array.isArray(req.params.publicId) ? req.params.publicId[0] : req.params.publicId,
  );

  const payment =
    await getPaymentByPublicId(publicId);

  if (!payment) {
    throw new AppError(
      "Payment not found",
      404,
    );
  }

  res.status(200).json({
    status: "success",
    data: {
      payment,
    },
  });
};

export const createPaymentHandler: RequestHandler = async (
  req,
  res,
) => {
  const payment = await createPayment(req.body);

  res.status(201).json({
    status: "success",
    data: {
      payment,
    },
  });
};

export const updatePaymentHandler: RequestHandler = async (
  req,
  res,
) => {
  const publicId = getPaymentPublicId(
    Array.isArray(req.params.publicId) ? req.params.publicId[0] : req.params.publicId,
  );

  const payment = await updatePayment(
    publicId,
    req.body,
  );

  if (!payment) {
    throw new AppError(
      "Payment not found",
      404,
    );
  }

  res.status(200).json({
    status: "success",
    data: {
      payment,
    },
  });
};

export const deletePaymentHandler: RequestHandler = async (
  req,
  res,
) => {
  const publicId = getPaymentPublicId(
    Array.isArray(req.params.publicId) ? req.params.publicId[0] : req.params.publicId,
  );

  const deleted =
    await deletePayment(publicId);

  if (!deleted) {
    throw new AppError(
      "Payment not found",
      404,
    );
  }

  res.status(204).send();
};