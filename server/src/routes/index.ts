import { Router } from "express";

import healthRoutes from "./health.routes";
import publicRoutes from "./public";
import adminRoutes from "./admin";

const router = Router();

router.use("/health", healthRoutes);

router.use("/public", publicRoutes);

router.use("/admin", adminRoutes);

export default router;