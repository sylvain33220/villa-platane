// src/routes/admin/payments.routes.ts

import { Router } from "express";

import {
  createPaymentHandler,
  deletePaymentHandler,
  getAllPayments,
  getPayment,
  updatePaymentHandler,
} from "../../controllers/admin/payments.controller";

import { authenticate } from "../../middlewares/authenticate.middleware";
import { validate } from "../../validator/generic.validator";

import {
  createPaymentSchema,
  updatePaymentSchema,
} from "../../validator/payments.validator";

const router = Router();

router.use(authenticate);

router.get("/", getAllPayments);

router.get("/:publicId", getPayment);

router.post(
  "/",
  validate(createPaymentSchema),
  createPaymentHandler,
);

router.patch(
  "/:publicId",
  validate(updatePaymentSchema),
  updatePaymentHandler,
);

router.delete(
  "/:publicId",
  deletePaymentHandler,
);

export default router;