

import pool from "../config/db.js";

export const getEmployeeDashboardService = async (userId: number) => {
    // Task statistics
    const taskQuery = `
        SELECT
            COUNT(*) AS total_tasks,
            COUNT(*) FILTER (
                WHERE status = 'Pending'
            ) AS pending_tasks,
            COUNT(*) FILTER (
                WHERE status = 'In Progress'
            ) AS in_progress_tasks,
            COUNT(*) FILTER (
                WHERE status = 'Completed'
            ) AS completed_tasks,
            COUNT(*) FILTER (
                WHERE status = 'Cancelled'
            ) AS cancelled_tasks
        FROM tasks
        WHERE assigned_to = $1
    `;

    // Leave statistics
    const leaveQuery = `
        SELECT
            COUNT(*) AS total_leaves,
            COUNT(*) FILTER (
                WHERE status = 'Pending'
            ) AS pending_leaves,
            COUNT(*) FILTER (
                WHERE status = 'Approved'
            ) AS approved_leaves,
            COUNT(*) FILTER (
                WHERE status = 'Rejected'
            ) AS rejected_leaves
        FROM public.leaves
        WHERE user_id = $1
    `;

    const [taskResult, leaveResult] = await Promise.all([
        pool.query(taskQuery, [userId]),
        pool.query(leaveQuery, [userId])
    ]);

    return {
        tasks: taskResult.rows[0],
        leaves: leaveResult.rows[0]
    };
};
