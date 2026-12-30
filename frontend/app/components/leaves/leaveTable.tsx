

"use client";

import { useState } from "react";
import type { Leave } from "@/app/types/leave";
import LeaveStatus from "./leaveStatus";

interface Props {
    leaves: Leave[];
    canReview: boolean;
    onReview: (
        leaveId: number,
        status: "Approved" | "Rejected",
        remarks: string
    ) => Promise<void>;
}

export default function LeaveTable({
    leaves,
    canReview,
    onReview
}: Props) {

    const [rejectingId, setRejectingId] = useState<number | null>(null);
    const [remarks, setRemarks] = useState("");
    const [loadingId, setLoadingId] = useState<number | null>(null);
    const [error, setError] = useState("");

    const handleDecision = async (
        leaveId: number,
        status: "Approved" | "Rejected"
    ) => {
        setError("");

        if (status === "Rejected" && !remarks.trim()) {
            setError("Please enter remarks before rejecting.");
            return;
        }

        try {
            setLoadingId(leaveId);

            await onReview(
                leaveId,
                status,
                status === "Rejected" ? remarks.trim() : ""
            );

            setRejectingId(null);
            setRemarks("");

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Unable to update leave request"
            );
        } finally {
            setLoadingId(null);
        }
    };

    const formatDate = (date: string) => {
        if (!date) return "N/A";

        const datePart = date.slice(0, 10);
        const [year, month, day] = datePart.split("-");

        return `${day}-${month}-${year}`;
    };

    if (leaves.length === 0) {
        return (
            <div className="bg-white border border-gray-200 rounded-xl p-10 text-center">
                <p className="text-gray-500">
                    No leave requests found.
                </p>
            </div>
        );
    }

    return (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

            <div className="overflow-x-auto">

                <table className="w-full text-sm text-left">

                    <thead className="bg-gray-50 text-gray-600">
                        <tr>
                            <th className="px-5 py-4">Leave ID</th>

                            {canReview && (
                                <th className="px-5 py-4">Employee</th>
                            )}

                            <th className="px-5 py-4">Leave Type</th>
                            <th className="px-5 py-4">Start Date</th>
                            <th className="px-5 py-4">End Date</th>
                            <th className="px-5 py-4">Reason</th>
                            <th className="px-5 py-4">Status</th>
                            <th className="px-5 py-4">Remarks</th>

                            {canReview && (
                                <th className="px-5 py-4">Action</th>
                            )}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">

                        {leaves.map((leave) => (

                            <tr key={leave.leave_id} className="hover:bg-gray-50">

                                <td className="px-5 py-4 text-gray-700">
                                    #{leave.leave_id}
                                </td>

                                {canReview && (
                                    <td className="px-5 py-4">
                                        <p className="font-medium text-gray-800">
                                            {leave.full_name}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {leave.username}
                                        </p>
                                    </td>
                                )}

                                <td className="px-5 py-4 text-gray-700">
                                    {leave.leave_type}
                                </td>

                                <td className="px-5 py-4 text-gray-700 whitespace-nowrap">
                                    {formatDate(leave.start_date)}
                                </td>

                                <td className="px-5 py-4 text-gray-700 whitespace-nowrap">
                                    {formatDate(leave.end_date)}
                                </td>

                                <td className="px-5 py-4 text-gray-700 min-w-48">
                                    {leave.reason}
                                </td>

                                <td className="px-5 py-4">
                                    <LeaveStatus status={leave.status} />
                                </td>

                                <td className="px-5 py-4 text-gray-600 min-w-40">
                                    {leave.remarks || "—"}
                                </td>

                                {canReview && (
                                    <td className="px-5 py-4 min-w-52">

                                        {leave.status === "Pending" ? (

                                            <div className="space-y-2">

                                                <div className="flex gap-2">

                                                    <button
                                                        onClick={() =>
                                                            handleDecision(
                                                                leave.leave_id,
                                                                "Approved"
                                                            )
                                                        }
                                                        disabled={loadingId === leave.leave_id}
                                                        className="text-green-700 hover:text-green-900 font-medium disabled:opacity-50"
                                                    >
                                                        Approve
                                                    </button>

                                                    <button
                                                        onClick={() => {
                                                            setRejectingId(leave.leave_id);
                                                            setRemarks("");
                                                            setError("");
                                                        }}
                                                        disabled={loadingId === leave.leave_id}
                                                        className="text-red-600 hover:text-red-800 font-medium disabled:opacity-50"
                                                    >
                                                        Reject
                                                    </button>

                                                </div>

                                                {rejectingId === leave.leave_id && (
                                                    <div className="space-y-2">

                                                        <textarea
                                                            value={remarks}
                                                            onChange={(e) => setRemarks(e.target.value)}
                                                            placeholder="Enter rejection remarks..."
                                                            rows={3}
                                                            className="w-full border border-gray-300 rounded-md p-2 bg-white text-gray-900 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-blue-500"
                                                        />

                                                        {error && (
                                                            <p className="text-xs text-red-600">
                                                                {error}
                                                            </p>
                                                        )}

                                                        <div className="flex gap-2">

                                                            <button
                                                                onClick={() =>
                                                                    handleDecision(
                                                                        leave.leave_id,
                                                                        "Rejected"
                                                                    )
                                                                }
                                                                disabled={loadingId === leave.leave_id}
                                                                className="bg-red-600 text-white px-3 py-1.5 rounded-md text-xs disabled:opacity-50"
                                                            >
                                                                {loadingId === leave.leave_id
                                                                    ? "Submitting..."
                                                                    : "Confirm Reject"}
                                                            </button>

                                                            <button
                                                                onClick={() => {
                                                                    setRejectingId(null);
                                                                    setRemarks("");
                                                                    setError("");
                                                                }}
                                                                className="border border-gray-300 text-gray-600 px-3 py-1.5 rounded-md text-xs"
                                                            >
                                                                Cancel
                                                            </button>

                                                        </div>

                                                    </div>
                                                )}

                                            </div>

                                        ) : (
                                            <span className="text-gray-400">
                                                Completed
                                            </span>
                                        )}

                                    </td>
                                )}

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}
