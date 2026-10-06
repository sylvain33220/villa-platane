import { Router } from "express";
import publicReviewsRoutes from "../public/reviews.routes";
import publicPricingsRoutes from "../public/pricings.routes";
import publicReservationsRoutes from "../public/reservations.routes";
import availabilityRoutes from "../public/availability.routes";
const router = Router();

// Routes public

router.use("/reviews",publicReviewsRoutes);

router.use("/pricings",publicPricingsRoutes);

router.use("/reservations",publicReservationsRoutes);

router.use("/availability",availabilityRoutes);

export default router;