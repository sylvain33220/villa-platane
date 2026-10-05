import { Router } from "express";

import { listPricing, getPricingPeriod, patchPricingPeriod, getPricingRate, patchPricingRate } from "../../controllers/admin/pricings.controller";

import { authenticate } from "../../middlewares/authenticate.middleware";
import { validate } from "../../validator/generic.validator";
import { updatePricingPeriodSchema, updatePricingRateSchema } from "../../validator/pricings.validator";

const router = Router();

router.use(authenticate);

router.get("/", listPricing);

router.get("/:periodId", getPricingPeriod);
  
router.get("/rates/:rateId", getPricingRate);

router.patch(
  "/rates/:rateId",
  validate(updatePricingRateSchema),
  patchPricingRate,
);

router.patch(
  "/:periodId",
  validate(updatePricingPeriodSchema),
  patchPricingPeriod,
);

export default router;