// src/routes/public/reservations.routes.ts

import { Router } from "express";

import { createPublicReservationHandler } from "../../controllers/public/reservations.controller";
import { validate } from "../../validator/generic.validator";
import { createPublicReservationSchema } from "../../validator/public-reservations.validator";

const router = Router();

router.post(
  "/",
  validate(createPublicReservationSchema, { stripUnknown: false, allowUnknown: false }),
  createPublicReservationHandler,
);

export default router;