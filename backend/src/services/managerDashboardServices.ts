
import pool from "../config/db.js";

export const getManagerDashboardService = async () => {

    // Employee count
    const employeeQuery = `
        SELECT COUNT(*) AS total_employees
        FROM users
        WHERE role = 'Employee'
    `;

    // Team task statistics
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
    `;

    // Employee leave statistics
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
    `;

    const [employeeResult, taskResult, leaveResult] =
        await Promise.all([
            pool.query(employeeQuery),
            pool.query(taskQuery),
            pool.query(leaveQuery)
        ]);

    return {
        employees: employeeResult.rows[0],
        tasks: taskResult.rows[0],
        leaves: leaveResult.rows[0]
    };
};
