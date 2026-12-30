

"use client";

import { useState } from "react";

interface Props {
    onSubmit: (data: {
        leave_type: string;
        start_date: string;
        end_date: string;
        reason: string;
    }) => Promise<void>;
}

export default function LeaveForm({ onSubmit }: Props) {

    const [leaveType, setLeaveType] = useState("Casual");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [reason, setReason] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();
        setError("");

        if (endDate < startDate) {
            setError("End date cannot be before start date.");
            return;
        }

        if (reason.trim().length < 5) {
            setError("Please provide a proper reason for leave.");
            return;
        }

        try {
            setLoading(true);

            await onSubmit({
                leave_type: leaveType,
                start_date: startDate,
                end_date: endDate,
                reason: reason.trim()
            });

            setStartDate("");
            setEndDate("");
            setReason("");
            setLeaveType("Casual Leave");

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Failed to submit leave application"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">

            <h2 className="text-lg font-semibold text-gray-800 mb-5">
                Apply for Leave
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Leave Type
                    </label>

                    <select
                        value={leaveType}
                        onChange={(e) => setLeaveType(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                        <option value="Casual">Casual Leave</option>
                        <option value="Sick">Sick Leave</option>
                        <option value="Personal">Personal Leave</option>
                        <option value="Emergency">Emergency Leave</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Start Date
                        </label>

                        <input
                            type="date"
                            value={startDate}
                            min={new Date().toLocaleDateString("en-CA")}
                            onChange={(e) => setStartDate(e.target.value)}
                            required
                            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            End Date
                        </label>

                        <input
                            type="date"
                            value={endDate}
                            min={startDate || new Date().toLocaleDateString("en-CA")}
                            onChange={(e) => setEndDate(e.target.value)}
                            required
                            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Reason for Leave
                    </label>

                    <textarea
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Explain why you need leave..."
                        rows={4}
                        required
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 bg-white text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                    />
                </div>

                {error && (
                    <p className="text-sm text-red-600">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium disabled:opacity-50"
                >
                    {loading ? "Submitting..." : "Submit Leave Request"}
                </button>

            </form>
        </div>
    );
}
