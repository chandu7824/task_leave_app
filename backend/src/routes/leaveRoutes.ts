
import { Router } from "express";

import {
    createLeave,
    getLeaves,
    updateLeave
} from "../controllers/leaveController.js";

import {
    isAuthenticated,
} from "../middlewares/authMiddleware.js";

import {authorize} from "../middlewares/authorize.js"

const router = Router();

router.post(
    "/",
    isAuthenticated,
    authorize("Employee"),
    createLeave
);

router.get(
    "/",
    isAuthenticated,
    authorize("Employee", "Manager", "Admin"),
    getLeaves
);

router.patch(
    "/:id/decision",
    isAuthenticated,
    authorize("Manager", "Admin"),
    updateLeave
);

export default router;
