// src/controllers/admin/stats.controller.ts

import type { RequestHandler } from "express";

import { getAdminStats } from "../../services/stats.service";

export const getStats: RequestHandler = async (
  _req,
  res,
) => {
  const stats = await getAdminStats();

  res.status(200).json({
    status: "success",
    data: {
      stats,
    },
  });
};