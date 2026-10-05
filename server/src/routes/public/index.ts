import { Router } from "express";
import publicReviewsRoutes from "../public/reviews.routes";

const router = Router();

// Routes public

router.use("/reviews",publicReviewsRoutes);

export default router;