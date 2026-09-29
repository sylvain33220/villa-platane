import { Router } from "express";

import { db } from "../config/database";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    await db.query("SELECT 1");

    res.status(200).json({
      status: "ok",
      database: "connected",
    });
  } catch {
    res.status(503).json({
      status: "error",
      database: "unavailable",
    });
  }
});

export default router;