import type { Request, Response } from "express";

import {
    getTasksService,
    createTaskService,
    updateTaskService,
    TaskServiceError,
    type TaskStatus,
    type TaskPriority
} from "../services/taskServices.js";

import { createLog } from "../services/logServices.js";

const validStatuses: TaskStatus[] = [
    "Pending",
    "In Progress",
    "Completed",
    "Cancelled"
];

const validPriorities: TaskPriority[] = [
    "Low",
    "Medium",
    "High"
];


export const getTasksController = async (
    req: Request,
    res: Response
) => {
    try {
        const { userId, role } = req.session.user!;

        const tasks = await getTasksService(userId, role);

        return res.status(200).json({
            success: true,
            tasks
        });

    } catch (error) {
        console.error(error);

        if (error instanceof TaskServiceError) {
            return res.status(error.statusCode).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve tasks"
        });
    }
};


export const createTaskController = async (
    req: Request,
    res: Response
) => {
    try {
        const { userId, role } = req.session.user!;

        if (role !== "Admin" && role !== "Manager") {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to create tasks"
            });
        }

        const {
            title,
            description,
            assigned_to,
            priority,
            due_date
        } = req.body;

        if (
            typeof title !== "string" ||
            !title.trim() ||
            typeof assigned_to !== "string" ||
            !assigned_to.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Task title and employee username are required"
            });
        }

        if (
            priority !== undefined &&
            !validPriorities.includes(priority)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid task priority"
            });
        }

        if (
            due_date !== undefined &&
            due_date !== null &&
            (
                typeof due_date !== "string" ||
                Number.isNaN(Date.parse(due_date))
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid due date"
            });
        }

        const task = await createTaskService({
            title: title.trim(),
            description,
            assigned_to: assigned_to.trim(),
            assigned_by: userId,
            priority,
            due_date
        });

        try {
            await createLog({
                userId: req.session.user!.userId,
                action: "TASK_CREATED",
                description: `${req.session.user!.username} created task "${task.title}" and assigned it to ${task.assigned_to_name}`
            });
        } catch (logError) {
            console.error("Task creation log failed:", logError);
        }

        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            task
        });

    } catch (error) {
        console.error(error);

        if (error instanceof TaskServiceError) {
            return res.status(error.statusCode).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to create task"
        });
    }
};


// UPDATE TASK
export const updateTaskController = async (
    req: Request,
    res: Response
) => {
    try {
        const { userId, role } = req.session.user!;

        const taskId = Number(req.params.taskId);

        if (!Number.isInteger(taskId) || taskId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const { status, priority } = req.body;

        if (
            status !== undefined &&
            !validStatuses.includes(status)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid task status"
            });
        }

        if (
            priority !== undefined &&
            !validPriorities.includes(priority)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid task priority"
            });
        }

        const task = await updateTaskService(
            taskId,
            userId,
            role,
            { status, priority }
        );

        try {
            await createLog({
                userId: req.session.user!.userId,
                action: "TASK_UPDATED",
                description: `${req.session.user!.username} updated task ID ${taskId}: ${JSON.stringify(req.body)}`
            });
        } catch (logError) {
            console.error("Task update log failed:", logError);
        }

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        console.error(error);

        if (error instanceof TaskServiceError) {
            return res.status(error.statusCode).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update task"
        });
    }
};