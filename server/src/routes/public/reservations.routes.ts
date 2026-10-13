// src/routes/public/reservations.routes.ts

import { Router } from "express";

import { createPublicReservationHandler } from "../../controllers/public/reservations.controller";
import { validate } from "../../validator/generic.validator";
import { createPublicReservationSchema , getPublicReservationQuoteSchema} from "../../validator/public-reservations.validator";

import { getPublicReservationQuoteHandler } from "../../controllers/public/reservations.controller";
const router = Router();

router.post(
  "/",
  validate(createPublicReservationSchema, { stripUnknown: false, allowUnknown: false }),
  createPublicReservationHandler,
);
router.post(
  "/quote",
  validate(getPublicReservationQuoteSchema),
  getPublicReservationQuoteHandler,
);
export default router;