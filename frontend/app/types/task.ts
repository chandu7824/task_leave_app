export type TaskStatus =
    | "Pending"
    | "In Progress"
    | "Completed"
    | "Cancelled";

export type TaskPriority = "Low" | "Medium" | "High";

export interface Task {
    task_id: number;
    title: string;
    description: string;
    assigned_to: number;
    assigned_by: number;
    assigned_to_name: string;
    assigned_by_name: string;
    priority: TaskPriority;
    status: TaskStatus;
    due_date: string;
    created_at: string;
}

export interface TaskFormData {
    title: string;
    description: string;
    assigned_to: string;
    priority: TaskPriority;
    due_date: string;
}

export interface TaskUser {
    user_id: number;
    user_name: string;
    role: string;
}