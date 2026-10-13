import { Router } from "express";

import authRoutes from "./auth.routes";
import adminRevierwsRoutes from "./reviews.routes";
import adminPricingsRoutes from "./pricings.routes";
import adminAvaibilityRoutes from "./availability-blocks.routes";
import reservationsRoutes from "./reservations.routes";
import paymentRoutes from "./payments.routes";
import statsRoutes from "./stats.routes";
import { csrfProtection } from "../../middlewares/csrf.middleware";

const router = Router();

router.use(csrfProtection);

router.use("/auth", authRoutes);

router.use("/reviews", adminRevierwsRoutes); 

router.use("/pricings", adminPricingsRoutes);

router.use("/availability-blocks", adminAvaibilityRoutes);

router.use("/reservations", reservationsRoutes);

router.use("/payments", paymentRoutes);

router.use("/stats", statsRoutes);

export default router;