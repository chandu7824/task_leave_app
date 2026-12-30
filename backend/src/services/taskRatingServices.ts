
import pool from "../config/db.js";

export class TaskRatingError extends Error {
    constructor(message: string, public statusCode: number) {
        super(message);
        this.name = "TaskRatingError";
    }
}

export const createTaskRatingService = async (
    taskId: number,
    ratedBy: number,
    rating: number,
    feedback?: string
) => {
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        throw new TaskRatingError("Rating must be between 1 and 5", 400);
    }

    const task = await pool.query(
        `SELECT task_id, status
         FROM tasks
         WHERE task_id = $1`,
        [taskId]
    );

    if (task.rowCount === 0) {
        throw new TaskRatingError("Task not found", 404);
    }

    if (task.rows[0].status !== "Completed") {
        throw new TaskRatingError(
            "Only completed tasks can be rated",
            400
        );
    }

    try {
        const result = await pool.query(
            `INSERT INTO task_ratings
                (task_id, rated_by, rating, feedback)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [taskId, ratedBy, rating, feedback?.trim() || null]
        );

        return result.rows[0];

    } catch (error: any) {
        if (error.code === "23505") {
            throw new TaskRatingError(
                "This task has already been rated",
                409
            );
        }

        throw error;
    }
};

export const getTaskRatingsService = async (taskId?: number) => {
    let query = `
        SELECT
            tr.*,
            t.title AS task_title,
            assignee.username AS assigned_to_name,
            rater.username AS rated_by_name
        FROM task_ratings tr
        JOIN tasks t ON tr.task_id = t.task_id
        JOIN users assignee ON t.assigned_to = assignee.user_id
        JOIN users rater ON tr.rated_by = rater.user_id
    `;

    const values: number[] = [];

    if (taskId !== undefined) {
        query += ` WHERE tr.task_id = $1`;
        values.push(taskId);
    }

    query += ` ORDER BY tr.created_at DESC`;

    const result = await pool.query(query, values);

    return result.rows;
};