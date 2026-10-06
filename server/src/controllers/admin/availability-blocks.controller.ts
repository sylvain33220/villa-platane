// src/controllers/admin/availability-blocks.controller.ts

import type { RequestHandler } from "express";

import {
  createAvailabilityBlock,
  deleteAvailabilityBlock,
  getAvailabilityBlockById,
  getAvailabilityBlocks,
  updateAvailabilityBlock,
} from "../../services/availability-blocks.service";

import { AppError } from "../../utils/AppError";

const getBlockId = (value: string): number => {
  const id = Number(value);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid availability block id", 400);
  }

  return id;
};

export const getAllAvailabilityBlocks: RequestHandler = async (
  _req,
  res,
) => {
  const blocks = await getAvailabilityBlocks();

  res.status(200).json({
    status: "success",
    data: {
      availabilityBlocks: blocks,
    },
  });
};

export const getAvailabilityBlock: RequestHandler = async (req, res) => {
  const id = getBlockId(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id);

  const block = await getAvailabilityBlockById(id);

  if (!block) {
    throw new AppError("Availability block not found", 404);
  }

  res.status(200).json({
    status: "success",
    data: {
      availabilityBlock: block,
    },
  });
};

export const createAvailabilityBlockHandler: RequestHandler = async (
  req,
  res,
) => {
  const block = await createAvailabilityBlock(req.body);

  res.status(201).json({
    status: "success",
    data: {
      availabilityBlock: block,
    },
  });
};

export const updateAvailabilityBlockHandler: RequestHandler = async (
  req,
  res,
) => {
  const id = getBlockId(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id);

  const block = await updateAvailabilityBlock(id, req.body);

  if (!block) {
    throw new AppError("Availability block not found", 404);
  }

  res.status(200).json({
    status: "success",
    data: {
      availabilityBlock: block,
    },
  });
};

export const deleteAvailabilityBlockHandler: RequestHandler = async (
  req,
  res,
) => {
  const id = getBlockId(Array.isArray(req.params.id) ? req.params.id[0] : req.params.id);

  const deleted = await deleteAvailabilityBlock(id);

  if (!deleted) {
    throw new AppError("Availability block not found", 404);
  }

  res.status(204).send();
};