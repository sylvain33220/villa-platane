import { Router } from "express";

import {
  listReviews,
  patchReview,
  removeReview,
  findByPublicId
} from "../../controllers/admin/reviews.controller";
import { authenticate } from "../../middlewares/authenticate.middleware";
import { validate } from "../../validator/generic.validator";
import { updateReviewSchema } from "../../validator/reviews.validator";

const router = Router();

router.use(authenticate);

router.get("/", listReviews);

router.get("/:publicId", findByPublicId);

router.patch(
  "/:publicId",
  validate(updateReviewSchema),
  patchReview,
);

router.delete("/:publicId", removeReview);

export default router;