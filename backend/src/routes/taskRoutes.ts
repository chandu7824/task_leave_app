import { Router } from "express";

import { isAuthenticated } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/authorize.js";

import {
    getTasksController,
    createTaskController,
    updateTaskController
} from "../controllers/taskController.js";

const router = Router();

router.get(
    "/tasks",
    isAuthenticated,
    getTasksController
);

router.post(
    "/tasks",
    isAuthenticated,
    authorize("Admin", "Manager"),
    createTaskController
);

router.patch(
    "/tasks/:taskId",
    isAuthenticated,
    updateTaskController
);

export default router;