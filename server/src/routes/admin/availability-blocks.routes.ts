// src/routes/admin/availability-blocks.routes.ts

import { Router } from "express";

import {
  createAvailabilityBlockHandler,
  deleteAvailabilityBlockHandler,
  getAllAvailabilityBlocks,
  getAvailabilityBlock,
  updateAvailabilityBlockHandler,
} from "../../controllers/admin/availability-blocks.controller";

import { authenticate } from "../../middlewares/authenticate.middleware";
import { validate } from "../../validator/generic.validator";

import {
  createAvailabilityBlockSchema,
  updateAvailabilityBlockSchema,
} from "../../validator/availability-blocks.validator";

const router = Router();

router.use(authenticate);

router.get("/", getAllAvailabilityBlocks);

router.get("/:id", getAvailabilityBlock);

router.post(
  "/",
  validate(createAvailabilityBlockSchema),
  createAvailabilityBlockHandler,
);

router.patch(
  "/:id",
  validate(updateAvailabilityBlockSchema),
  updateAvailabilityBlockHandler,
);

router.delete("/:id", deleteAvailabilityBlockHandler);

export default router;