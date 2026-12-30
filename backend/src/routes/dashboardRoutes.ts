
import { Router } from "express";
import { getEmployeeDashboard } from "../controllers/dashboardController.js";
import {isAuthenticated} from "../middlewares/authMiddleware.js";
import {authorize} from "../middlewares/authorize.js";
import { getManagerDashboard } from "../controllers/managerDashboardController.js";

const router = Router();

router.get(
    "/employee",
    isAuthenticated,
    authorize("Employee"),
    getEmployeeDashboard
);

router.get(
    "/manager",
    isAuthenticated,
    authorize("Manager"),
    getManagerDashboard
);

export default router;
