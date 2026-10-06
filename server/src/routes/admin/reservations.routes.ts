// src/routes/admin/reservations.routes.ts

import { Router } from "express";

import {
  createReservationHandler,
  deleteReservationHandler,
  getAllReservations,
  getReservation,
  updateReservationHandler,
} from "../../controllers/admin/reservations.controller";

import { authenticate } from "../../middlewares/authenticate.middleware";
import { validate } from "../../validator/generic.validator";

import {
  createReservationSchema,
  updateReservationSchema,
} from "../../validator/reservations.validator";

const router = Router();

router.use(authenticate);

router.get("/", getAllReservations);

router.get("/:publicId", getReservation);

router.post(
  "/",
  validate(createReservationSchema),
  createReservationHandler,
);

router.patch(
  "/:publicId",
  validate(updateReservationSchema),
  updateReservationHandler,
);

router.delete(
  "/:publicId",
  deleteReservationHandler,
);

export default router;