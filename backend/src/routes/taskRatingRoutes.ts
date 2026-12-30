import { Router } from "express";

import {
    createTaskRating,
    getTaskRatings
} from "../controllers/taskRatingController.js";

import {
    isAuthenticated,
} from "../middlewares/authMiddleware.js";

import {authorize} from "../middlewares/authorize.js"

const router = Router();

router.get(
    "/",
    isAuthenticated,
    authorize("Admin", "Manager", "Employee"),
    getTaskRatings
);

router.get(
    "/:taskId",
    isAuthenticated,
    authorize("Admin", "Manager", "Employee"),
    getTaskRatings
);

router.post(
    "/:taskId",
    isAuthenticated,
    authorize("Admin", "Manager"),
    createTaskRating
);

export default router;