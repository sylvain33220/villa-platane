import { Router } from "express";

import { authenticate } from "../../middlewares/authenticate.middleware";
import { login, me } from "../../controllers/admin/auth.controller";
import { validate } from "../../validator/generic.validator";
import { loginSchema } from "../../validator/auth.validator";
const router = Router();

router.get("/me", authenticate,me );

router.post("/login", validate(loginSchema), login);

export default router;