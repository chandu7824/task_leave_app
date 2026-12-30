
import type { Request, Response } from "express";

import {
    createTaskRatingService,
    getTaskRatingsService,
    TaskRatingError
} from "../services/taskRatingServices.js";

export const createTaskRating = async (
    req: Request,
    res: Response
) => {
    try {
        const taskId = Number(req.params.taskId);
        const { rating, feedback } = req.body;

        if (!Number.isInteger(taskId) || taskId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const result = await createTaskRatingService(
            taskId,
            req.session.user!.userId,
            Number(rating),
            feedback
        );

        return res.status(201).json({
            success: true,
            message: "Task rated successfully",
            rating: result
        });

    } catch (error) {
        if (error instanceof TaskRatingError) {
            return res.status(error.statusCode).json({
                success: false,
                message: error.message
            });
        }

        console.error("Create task rating error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const getTaskRatings = async (
    req: Request,
    res: Response
) => {
    try {
        const taskId = req.params.taskId
            ? Number(req.params.taskId)
            : undefined;

        if (
            taskId !== undefined &&
            (!Number.isInteger(taskId) || taskId <= 0)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const ratings = await getTaskRatingsService(taskId);

        return res.status(200).json({
            success: true,
            ratings
        });

    } catch (error) {
        console.error("Get task ratings error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};