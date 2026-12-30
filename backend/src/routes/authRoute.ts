
import { Router } from "express";
import { loginController, logoutController, getCurrentUser } from "../controllers/authController.js";
import { isAuthenticated } from "../middlewares/authMiddleware.js";

const router = Router();

router.post("/login", loginController);
router.post("/logout", isAuthenticated, logoutController);
router.get("/me", getCurrentUser)

export default router; 