
'use client';

import { useContext, useState, useEffect } from "react";
import Link from "next/link";
import { AuthContext } from "@/app/context/AuthContext";

interface DashboardStats {
    tasks: {
        total_tasks: string;
        pending_tasks: string;
        in_progress_tasks: string;
        completed_tasks: string;
        cancelled_tasks: string;
    };
    leaves: {
        total_leaves: string;
        pending_leaves: string;
        approved_leaves: string;
        rejected_leaves: string;
    };
}

export default function EmployeeDashboard() {
    const { user } = useContext(AuthContext);

    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5001/api/dashboard/employee",
                    {
                        method: "GET",
                        credentials: "include"
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to fetch dashboard");
                }

                setStats(data.dashboard);

            } catch (error) {
                console.error("Dashboard error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    const taskStats = [
    {
        title: "Total Tasks",
        value: Number(stats?.tasks.total_tasks ?? 0),
        color: "text-blue-600",
        bg: "bg-blue-50",
        icon: "📋"
    },
    {
        title: "Pending",
        value: Number(stats?.tasks.pending_tasks ?? 0),
        color: "text-yellow-600",
        bg: "bg-yellow-50",
        icon: "⏳"
    },
    {
        title: "In Progress",
        value: Number(stats?.tasks.in_progress_tasks ?? 0),
        color: "text-purple-600",
        bg: "bg-purple-50",
        icon: "🔄"
    },
    {
        title: "Completed",
        value: Number(stats?.tasks.completed_tasks ?? 0),
        color: "text-green-600",
        bg: "bg-green-50",
        icon: "✅"
    }
    ];

    const leaveStats = [
        {
            title: "Total Leaves",
            value: Number(stats?.leaves.total_leaves ?? 0)
        },
        {
            title: "Pending",
            value: Number(stats?.leaves.pending_leaves ?? 0)
        },
        {
            title: "Approved",
            value: Number(stats?.leaves.approved_leaves ?? 0)
        },
        {
            title: "Rejected",
            value: Number(stats?.leaves.rejected_leaves ?? 0)
        }
    ];

    const quickLinks = [
        {
            title: "My Tasks",
            description: "View your assigned tasks and update their progress.",
            href: "/tasks",
            icon: "📋",
        },
        {
            title: "Apply for Leave",
            description: "Submit a new leave request.",
            href: "/leaves",
            icon: "📅",
        },
        {
            title: "Leave History",
            description: "Track your previous leave requests.",
            href: "/leaves",
            icon: "🗂️",
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-6 md:p-10">

            {/* Welcome */}
            <div className="mb-8">
                <p className="text-sm text-gray-500 mb-2">
                    Employee Dashboard
                </p>

                <h1 className="text-3xl font-bold text-gray-900">
                    Welcome back, {user?.username || "Employee"}!
                </h1>

                <p className="text-gray-500 mt-2">
                    Here's an overview of your work and leave activities.
                </p>
            </div>

            {/* Profile */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
                <h2 className="text-lg font-semibold text-gray-900 mb-5">
                    My Profile
                </h2>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">

                    <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-2xl font-bold text-blue-700">
                        {user?.username?.charAt(0).toUpperCase() || "E"}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 flex-1 w-full">

                        <div>
                            <p className="text-sm text-gray-500">Username</p>
                            <p className="font-medium text-gray-900 mt-1">
                                {user?.username || "N/A"}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Role</p>
                            <p className="font-medium text-gray-900 mt-1">
                                {user?.role || "Employee"}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">Account Status</p>
                            <p className="font-medium text-green-600 mt-1">
                                Active
                            </p>
                        </div>

                    </div>
                </div>
            </div>

            {/* Task Statistics */}
            <section className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-5">
                    My Task Overview
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    {taskStats.map((stat) => (
                        <div
                            key={stat.title}
                            className="bg-white border border-gray-200 rounded-xl p-5"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-gray-500">
                                    {stat.title}
                                </p>
                                <span className={`p-2 rounded-lg ${stat.bg}`}>
                                    {stat.icon}
                                </span>
                            </div>

                            <p className={`text-3xl font-bold mt-4 ${stat.color}`}>
                                {stat.value}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Leave Statistics */}
            <section className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-5">
                    My Leave Overview
                </h2>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                    {leaveStats.map((stat) => (
                        <div
                            key={stat.title}
                            className="bg-white border border-gray-200 rounded-xl p-5"
                        >
                            <p className="text-sm text-gray-500">
                                {stat.title}
                            </p>

                            <p className="text-2xl font-bold text-gray-900 mt-3">
                                {stat.value}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Quick Access */}
            <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-5">
                    Quick Access
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {quickLinks.map((item) => (
                        <Link
                            key={item.title}
                            href={item.href}
                            className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md hover:border-blue-300 transition-all"
                        >
                            <div className="text-3xl mb-4">
                                {item.icon}
                            </div>

                            <h3 className="text-lg font-semibold text-gray-900">
                                {item.title}
                            </h3>

                            <p className="text-sm text-gray-500 mt-2">
                                {item.description}
                            </p>

                            <p className="text-sm font-medium text-blue-600 mt-5">
                                Open section →
                            </p>
                        </Link>
                    ))}
                </div>
            </section>

        </div>
    );
}
