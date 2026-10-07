import { Router } from "express";

import authRoutes from "./auth.routes";
import adminRevierwsRoutes from "./reviews.routes";
import adminPricingsRoutes from "./pricings.routes";
import adminAvaibilityRoutes from "./availability-blocks.routes";
import reservationsRoutes from "./reservations.routes";
import paymentRoutes from "./payments.routes";

const router = Router();

router.use("/auth", authRoutes);

router.use("/reviews", adminRevierwsRoutes); 

router.use("/pricings", adminPricingsRoutes);

router.use("/availability-blocks", adminAvaibilityRoutes);

router.use("/reservations", reservationsRoutes);

router.use("/payments", paymentRoutes);

export default router;