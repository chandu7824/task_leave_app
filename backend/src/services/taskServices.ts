import pool from "../config/db.js";

export type TaskStatus =
    | "Pending"
    | "In Progress"
    | "Completed"
    | "Cancelled";

export type TaskPriority = "Low" | "Medium" | "High";

type UserRole = "Admin" | "Manager" | "Employee";

interface CreateTaskInput {
    title: string;
    description?: string;
    assigned_to: string;
    assigned_by: number;
    priority?: TaskPriority;
    due_date?: string | null;
}

interface UpdateTaskInput {
    status?: TaskStatus;
    priority?: TaskPriority;
}

export class TaskServiceError extends Error {
    constructor(message: string, public statusCode: number) {
        super(message);
        this.name = "TaskServiceError";
    }
}

export const getTasksService = async (
    userId: number,
    role: UserRole
) => {
    let query = `
        SELECT
            t.*,
            assignee.username AS assigned_to_name,
            assigner.username AS assigned_by_name
        FROM tasks t
        JOIN users assignee
            ON t.assigned_to = assignee.user_id
        JOIN users assigner
            ON t.assigned_by = assigner.user_id
    `;

    const values: number[] = [];

    if (role === "Employee") {
        query += ` WHERE t.assigned_to = $1`;
        values.push(userId);
    } else if (role !== "Admin" && role !== "Manager") {
        throw new TaskServiceError("Invalid user role", 403);
    }

    query += ` ORDER BY t.created_at DESC`;

    const result = await pool.query(query, values);

    return result.rows;
};


export const createTaskService = async (
    taskData: CreateTaskInput
) => {
    const {
        title,
        description,
        assigned_to,
        assigned_by,
        priority = "Medium",
        due_date
    } = taskData;

    const employee = await pool.query(
        `SELECT user_id
         FROM users
         WHERE username = $1 AND role = 'Employee'`,
        [assigned_to]
    );

    if (employee.rowCount === 0) {
        throw new TaskServiceError(
            "Employee not found. Check the username.",
            404
        );
    }

    const assignedToId = employee.rows[0].user_id;

    const result = await pool.query(
        `INSERT INTO tasks (
            title,
            description,
            assigned_to,
            assigned_by,
            priority,
            due_date
        )
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *`,
        [
            title,
            description || null,
            assignedToId,
            assigned_by,
            priority,
            due_date || null
        ]
    );

    const task = await pool.query(
        `SELECT
            t.*,
            assignee.username AS assigned_to_name,
            assigner.username AS assigned_by_name
         FROM tasks t
         JOIN users assignee
            ON t.assigned_to = assignee.user_id
         JOIN users assigner
            ON t.assigned_by = assigner.user_id
         WHERE t.task_id = $1`,
        [result.rows[0].task_id]
    );

    return task.rows[0];
};


// UPDATE TASK
export const updateTaskService = async (
    taskId: number,
    userId: number,
    role: UserRole,
    updates: UpdateTaskInput
) => {
    const { status, priority } = updates;

    if (role === "Employee" && priority !== undefined) {
        throw new TaskServiceError(
            "Employees cannot change task priority",
            403
        );
    }

    if (!["Admin", "Manager", "Employee"].includes(role)) {
        throw new TaskServiceError("Invalid user role", 403);
    }

    const updateFields: string[] = [];
    const values: (string | number)[] = [];

    if (status !== undefined) {
        values.push(status);
        updateFields.push(`status = $${values.length}`);
    }

    if (priority !== undefined) {
        values.push(priority);
        updateFields.push(`priority = $${values.length}`);
    }

    if (updateFields.length === 0) {
        throw new TaskServiceError(
            "Provide status or priority to update",
            400
        );
    }

    updateFields.push("updated_at = CURRENT_TIMESTAMP");

    values.push(taskId);

    let query = `
        UPDATE tasks
        SET ${updateFields.join(", ")}
        WHERE task_id = $${values.length}
    `;

    if (role === "Employee") {
        values.push(userId);
        query += ` AND assigned_to = $${values.length}`;
    }

    query += " RETURNING task_id";

    const result = await pool.query(query, values);

    if (result.rowCount === 0) {
        throw new TaskServiceError(
            "Task not found or you do not have permission to update it",
            404
        );
    }

    const updatedTask = await pool.query(
        `SELECT
            t.*,
            assignee.username AS assigned_to_name,
            assigner.username AS assigned_by_name
         FROM tasks t
         JOIN users assignee
            ON t.assigned_to = assignee.user_id
         JOIN users assigner
            ON t.assigned_by = assigner.user_id
         WHERE t.task_id = $1`,
        [taskId]
    );

    return updatedTask.rows[0];
};