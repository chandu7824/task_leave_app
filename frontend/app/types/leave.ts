

export type LeaveStatus = "Pending" | "Approved" | "Rejected";

export interface Leave {
    leave_id: number;
    user_id: number;
    username: string;
    full_name: string;

    leave_type: string;
    start_date: string;
    end_date: string;
    reason: string;

    status: LeaveStatus;
    remarks: string | null;

    reviewed_by: number | null;
    reviewed_by_name: string | null;
    reviewed_at: string | null;
    created_at: string;
}
