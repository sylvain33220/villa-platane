// src/routes/admin/stats.routes.ts

import { Router } from "express";

import { getStats } from "../../controllers/admin/stats.controller";
import { authenticate } from "../../middlewares/authenticate.middleware";

const router = Router();

router.use(authenticate);

router.get("/", getStats);

export default router;