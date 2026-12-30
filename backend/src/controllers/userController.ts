
import type { Request, Response } from "express";

import {
    getUsersService,
    deleteUserService,
    createUserService
} from "../services/userServices.js";

import bcrypt from "bcrypt";
import { createLog } from "../services/logServices.js";


export const createUser = async (
    req: Request,
    res: Response
) => {

    try {

        const {
            username,
            password,
            full_name,
            email,
            doj,
            role
        } = req.body;

        if (
            !username?.trim() ||
            !password ||
            !full_name?.trim() ||
            !email?.trim() ||
            !doj ||
            !role
        ) {

            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });

        }

        if (username.trim().length < 3) {

            return res.status(400).json({
                success: false,
                message: "Username must contain at least 3 characters"
            });

        }

        if (password.length < 8) {

            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters"
            });

        }

        const allowedRoles = [
            "Admin",
            "Manager",
            "Employee"
        ];

        if (!allowedRoles.includes(role)) {

            return res.status(400).json({
                success: false,
                message: "Invalid user role"
            });

        }

        const passwordHash = await bcrypt.hash(password, 12);

        const newUser = await createUserService(
            username.trim(),
            passwordHash,
            full_name.trim(),
            email.trim(),
            doj,
            role
        );

        try {
            await createLog({
                userId: req.session.user!.userId,
                action: "USER_CREATED",
                description: `Admin ${req.session.user!.username} created user ${newUser.username} with role ${newUser.role}`
            });
        } catch (logError) {
            console.error("User creation log failed:", logError);
        }

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            user: newUser
        });

    } catch (error) {

        console.error("Create User Error:", error);

        const dbError = error as { code?: string };

        if (dbError.code === "23505") {

            return res.status(409).json({
                success: false,
                message: "Username already exists"
            });

        }

        return res.status(500).json({
            success: false,
            message: "Failed to create user"
        });

    }

};



export const getUsers = async (
    req: Request,
    res: Response
) => {

    try {

        const users = await getUsersService();

        return res.status(200).json({
            success: true,
            users
        });

    } catch (error) {

        console.error("Get Users Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch users"
        });

    }

};


export const deleteUser = async (
    req: Request,
    res: Response
) => {

    try {

        const userId = Number(req.params.id);

        if (!Number.isInteger(userId) || userId <= 0) {

            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });

        }


        const loggedInUserId = req.session.user?.userId;

        if (loggedInUserId === userId) {
            return res.status(403).json({
                success: false,
                message: "You cannot delete your own account"
            });
        }


        const deletedUser = await deleteUserService(userId);

        if (!deletedUser) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        try {
            await createLog({
                userId: req.session.user!.userId,
                action: "USER_DELETED",
                description: `Admin ${req.session.user!.username} deleted user ${deletedUser.username}`
            });
        } catch (logError) {
            console.error("User deletion log failed:", logError);
        }

        return res.status(200).json({
            success: true,
            message: "User deleted successfully",
            user: deletedUser
        });

    } catch (error) {

        console.error("Delete User Error:", error);

        const dbError = error as { code?: string };

        if (dbError.code === "23503") {
            return res.status(409).json({
                success: false,
                message: "Cannot delete this user because associated records exist."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to delete user"
        });

    }

};
