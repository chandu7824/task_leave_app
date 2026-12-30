

"use client";

import { useCallback, useEffect, useState } from "react";

import LeaveForm from "@/app/components/leaves/leaveForm";
import LeaveTable from "@/app/components/leaves/leaveTable";

import type { Leave } from "@/app/types/leave";

interface LoggedInUser {
    userId: number;
    username: string;
    role: "Admin" | "Manager" | "Employee";
}

const API_URL = "http://localhost:5001/api";

export default function LeavesPage() {

    const [user, setUser] = useState<LoggedInUser | null>(null);
    const [leaves, setLeaves] = useState<Leave[]>([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const isEmployee = user?.role === "Employee";
    const canReview =
        user?.role === "Admin" || user?.role === "Manager";

    // Fetch logged-in user and leave requests
    const fetchData = useCallback(async () => {

        try {
            setError("");

            const userResponse = await fetch(
                `${API_URL}/auth/me`,
                {
                    credentials: "include"
                }
            );

            const userData = await userResponse.json();

            if (!userResponse.ok) {
                throw new Error(
                    userData.message || "Unable to fetch user details"
                );
            }

            setUser(userData.user);

            const leaveResponse = await fetch(
                `${API_URL}/leaves`,
                {
                    credentials: "include"
                }
            );

            const leaveData = await leaveResponse.json();

            if (!leaveResponse.ok) {
                throw new Error(
                    leaveData.message || "Unable to fetch leaves"
                );
            }

            setLeaves(leaveData.leaves || []);

        } catch (error) {

            console.error("Fetch Leaves Error:", error);

            setError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            );

        } finally {
            setLoading(false);
        }

    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);


    // Employee applies for leave
    const handleApplyLeave = async (formData: {
        leave_type: string;
        start_date: string;
        end_date: string;
        reason: string;
    }) => {

        const response = await fetch(
            `${API_URL}/leaves`,
            {
                method: "POST",

                credentials: "include",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(formData)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Failed to submit leave application"
            );
        }

        await fetchData();
    };


    // Manager/Admin approves or rejects leave
    const handleReviewLeave = async (
        leaveId: number,
        status: "Approved" | "Rejected",
        remarks: string
    ) => {

        const response = await fetch(
            `${API_URL}/leaves/${leaveId}/decision`,
            {
                method: "PATCH",

                credentials: "include",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    status,
                    remarks
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Failed to update leave request"
            );
        }

        await fetchData();
    };


    if (loading) {
        return (
            <div className="p-8 text-center text-gray-600">
                Loading leave requests...
            </div>
        );
    }


    if (error && !user) {
        return (
            <div className="p-8 text-center text-red-600">
                {error}
            </div>
        );
    }


    return (

        <div className="p-6 md:p-8 bg-gray-50 min-h-screen">

            {/* Page Header */}

            <div className="mb-8">

                <h1 className="text-2xl font-bold text-gray-800">
                    Leave Management
                </h1>

                <p className="text-sm text-gray-500 mt-1">
                    {isEmployee
                        ? "Apply for leave and track your applications."
                        : "View and manage employee leave applications."
                    }
                </p>

            </div>


            {/* Employee Leave Form */}

            {isEmployee && (
                <div className="mb-8">
                    <LeaveForm
                        onSubmit={handleApplyLeave}
                    />
                </div>
            )}


            {/* Leave Summary */}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

                <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <p className="text-sm text-gray-500">
                        Total Requests
                    </p>

                    <h2 className="text-2xl font-bold text-gray-800 mt-2">
                        {leaves.length}
                    </h2>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <p className="text-sm text-gray-500">
                        Pending
                    </p>

                    <h2 className="text-2xl font-bold text-yellow-600 mt-2">
                        {leaves.filter(
                            leave => leave.status === "Pending"
                        ).length}
                    </h2>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <p className="text-sm text-gray-500">
                        Approved
                    </p>

                    <h2 className="text-2xl font-bold text-green-600 mt-2">
                        {leaves.filter(
                            leave => leave.status === "Approved"
                        ).length}
                    </h2>
                </div>

            </div>


            {/* Leave Requests */}

            <div className="mb-5">

                <h2 className="text-lg font-semibold text-gray-800">
                    {isEmployee
                        ? "My Leave Requests"
                        : "Employee Leave Requests"
                    }
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                    {canReview
                        ? "Review and manage employee leave applications."
                        : "Track the status of your leave applications."
                    }
                </p>

            </div>


            {error && (
                <p className="mb-4 text-sm text-red-600">
                    {error}
                </p>
            )}

            <LeaveTable
                leaves={leaves}
                canReview={!!canReview}
                onReview={handleReviewLeave}
            />

        </div>
    );
}
