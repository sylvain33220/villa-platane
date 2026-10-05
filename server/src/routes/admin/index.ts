import { Router } from "express";

import authRoutes from "./auth.routes";
import adminRevierwsRoutes from "./reviews.routes";

const router = Router();

router.use("/auth", authRoutes);

router.use("/reviews", adminRevierwsRoutes);
// Plus tard :
// router.use("/bookings", bookingRoutes);
// router.use("/availability", availabilityRoutes);
// router.use("/content", contentRoutes);

export default router;