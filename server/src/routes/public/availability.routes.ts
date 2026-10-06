// src/routes/public/availability.routes.ts

import { Router } from "express";

import { getPublicAvailability } from "../../controllers/public/availability.controller";

const router = Router();

router.get("/", getPublicAvailability);

export default router;