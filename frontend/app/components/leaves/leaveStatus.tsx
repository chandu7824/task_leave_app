
'use client'

import type { LeaveStatus as Status } from "@/app/types/leave";

interface Props {
    status: Status;
}

export default function LeaveStatus({ status }: Props) {

    const styles = {
        Pending: "bg-yellow-100 text-yellow-700",
        Approved: "bg-green-100 text-green-700",
        Rejected: "bg-red-100 text-red-700"
    };

    return (
        <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status]}`}
        >
            {status}
        </span>
    );
}
