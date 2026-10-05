import { Router } from "express";
import publicReviewsRoutes from "../public/reviews.routes";
import publicPricingsRoutes from "../public/pricings.routes";
const router = Router();

// Routes public

router.use("/reviews",publicReviewsRoutes);

router.use("/pricings",publicPricingsRoutes);

export default router;