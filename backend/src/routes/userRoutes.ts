
import { Router } from "express";

import {
    getUsers,
    deleteUser,
    createUser
} from "../controllers/userController.js";


import {authorize} from "../middlewares/authorize.js";

const router = Router();

router.get(
    "/",
    authorize("Admin"),
    getUsers
);

router.post(
    "/",
    authorize("Admin"),
    createUser
);

router.delete(
    "/:id",
    authorize("Admin"),
    deleteUser
);

export default router;
