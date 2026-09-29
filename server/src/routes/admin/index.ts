import { Router } from "express";

import authRoutes from "./auth.routes";

const router = Router();

router.use("/auth", authRoutes);

// Plus tard :
// router.use("/bookings", bookingRoutes);
// router.use("/availability", availabilityRoutes);
// router.use("/content", contentRoutes);

export default router;