import { Router } from "express";

import { authenticate } from "../../middlewares/authenticate.middleware";

const router = Router();

router.get("/me", authenticate, (req, res) => {
  res.status(200).json({
    user: req.user,
  });
});

export default router;