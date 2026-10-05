import { Router } from "express";

import {
  listPublicReviews,
  submitReview,
} from "../../controllers/public/reviews.controller";
import { validate } from "../../validator/generic.validator";
import { createReviewSchema } from "../../validator/reviews.validator";

const router = Router();

router.get("/", listPublicReviews);

router.post("/", validate(createReviewSchema), submitReview);

export default router;