import { Router } from "express";

import {
  listReviews,
  patchReview,
  removeReview,
  findByPublicId,
  createAdminReview 
} from "../../controllers/admin/reviews.controller";
import { authenticate } from "../../middlewares/authenticate.middleware";
import { validate } from "../../validator/generic.validator";
import { updateReviewSchema, createAdminReviewSchema } from "../../validator/reviews.validator";

const router = Router();

router.use(authenticate);

router.post("/", validate(createAdminReviewSchema),createAdminReview,);

router.get("/", listReviews);

router.get("/:publicId", findByPublicId);

router.patch("/:publicId", validate(updateReviewSchema), patchReview);

router.delete("/:publicId", removeReview);

export default router;
