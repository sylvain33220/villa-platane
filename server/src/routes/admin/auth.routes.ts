import { Router } from "express";

import { authenticate } from "../../middlewares/authenticate.middleware";
import { login, me, logout } from "../../controllers/admin/auth.controller";
import { validate } from "../../validator/generic.validator";
import { loginSchema } from "../../validator/auth.validator";
import { csrfProtection } from "../../middlewares/csrf.middleware";
const router = Router();

router.get("/me", authenticate,me );

router.post("/login", csrfProtection, validate(loginSchema), login);

router.post("/logout",csrfProtection, authenticate, logout);

export default router;