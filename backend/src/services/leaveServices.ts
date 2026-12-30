

import pool from "../config/db.js";

export const createLeaveService = async (
    userId: number,
    leaveType: string,
    startDate: string,
    endDate: string,
    reason: string
) => {
    const query = `
        INSERT INTO public.leaves (
            user_id,
            leave_type,
            start_date,
            end_date,
            reason
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
    `;

    const result = await pool.query(query, [
        userId,
        leaveType,
        startDate,
        endDate,
        reason
    ]);

    return result.rows[0];
};


export const getLeavesService = async (
    userId: number | null
) => {
    const query = `
        SELECT
            l.leave_id,
            l.user_id,
            u.username,
            u.full_name,
            l.leave_type,
            l.start_date,
            l.end_date,
            l.reason,
            l.status,
            l.remarks,
            l.reviewed_by,
            reviewer.username AS reviewed_by_name,
            l.reviewed_at,
            l.created_at
        FROM public.leaves l
        JOIN users u
            ON l.user_id = u.user_id
        LEFT JOIN users reviewer
            ON l.reviewed_by = reviewer.user_id
        WHERE ($1::INTEGER IS NULL OR l.user_id = $1)
        ORDER BY l.created_at DESC
    `;

    const result = await pool.query(query, [userId]);

    return result.rows;
};


export const reviewLeaveService = async (
    leaveId: number,
    reviewerId: number,
    status: "Approved" | "Rejected",
    remarks: string | null
) => {
    const query = `
        UPDATE public.leaves
        SET
            status = $1,
            remarks = $2,
            reviewed_by = $3,
            reviewed_at = CURRENT_TIMESTAMP
        WHERE leave_id = $4
          AND status = 'Pending'
        RETURNING
            leave_id,
            user_id,
            leave_type,
            start_date,
            end_date,
            reason,
            status,
            remarks,
            reviewed_by,
            reviewed_at,
            (
                SELECT username
                FROM users
                WHERE user_id = public.leaves.user_id
            ) AS employee_username
    `;

    const result = await pool.query(query, [
        status,
        remarks,
        reviewerId,
        leaveId
    ]);

    return result.rows[0] ?? null;
};
