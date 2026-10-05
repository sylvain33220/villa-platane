import { Router } from "express";

import { listPricing } from "../../controllers/public/pricings.controller";

const router = Router();

router.get("/", listPricing);

export default router;