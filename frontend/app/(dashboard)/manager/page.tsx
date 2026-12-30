
'use client';

import { useContext, useEffect, useState } from "react";
import Link from "next/link";
import { AuthContext } from "@/app/context/AuthContext";

interface ManagerDashboardStats {
    employees: {
        total_employees: string;
    };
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

const API_URL = "http://localhost:5001/api";

export default function ManagerDashboard() {
    const { user } = useContext(AuthContext);

    const [stats, setStats] = useState<ManagerDashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await fetch(
                    `${API_URL}/dashboard/manager`,
                    {
                        method: "GET",
                        credentials: "include"
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Failed to fetch dashboard"
                    );
                }

                setStats(data.dashboard);

            } catch (error) {
                setError(
                    error instanceof Error
                        ? error.message
                        : "Something went wrong"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    const taskStats = [
        {
            title: "Total Tasks",
            value: stats?.tasks.total_tasks ?? 0,
            color: "text-blue-600",
            bg: "bg-blue-50",
            icon: "📋"
        },
        {
            title: "Pending",
            value: stats?.tasks.pending_tasks ?? 0,
            color: "text-yellow-600",
            bg: "bg-yellow-50",
            icon: "⏳"
        },
        {
            title: "In Progress",
            value: stats?.tasks.in_progress_tasks ?? 0,
            color: "text-purple-600",
            bg: "bg-purple-50",
            icon: "🔄"
        },
        {
            title: "Completed",
            value: stats?.tasks.completed_tasks ?? 0,
            color: "text-green-600",
            bg: "bg-green-50",
            icon: "✅"
        },
        {
            title: "Cancelled",
            value: stats?.tasks.cancelled_tasks ?? 0,
            color: "text-red-600",
            bg: "bg-red-50",
            icon: "❌"
        }
    ];

    const leaveStats = [
        {
            title: "Total Leave Requests",
            value: stats?.leaves.total_leaves ?? 0,
            color: "text-blue-600"
        },
        {
            title: "Pending",
            value: stats?.leaves.pending_leaves ?? 0,
            color: "text-yellow-600"
        },
        {
            title: "Approved",
            value: stats?.leaves.approved_leaves ?? 0,
            color: "text-green-600"
        },
        {
            title: "Rejected",
            value: stats?.leaves.rejected_leaves ?? 0,
            color: "text-red-600"
        }
    ];

    const quickLinks = [
        {
            title: "Manage Tasks",
            description: "Create, assign and monitor employee tasks.",
            href: "/tasks",
            icon: "📋"
        },
        {
            title: "Manage Leaves",
            description: "Review, approve or reject leave requests.",
            href: "/leaves",
            icon: "📅"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-6 md:p-10">

            {/* Welcome Section */}
            <div className="mb-8">
                <p className="text-sm text-gray-500 mb-2">
                    Manager Dashboard
                </p>

                <h1 className="text-3xl font-bold text-gray-900">
                    Welcome back, {user?.username || "Manager"}!
                </h1>

                <p className="text-gray-500 mt-2">
                    Monitor your team's tasks and leave activities.
                </p>
            </div>

            {/* Profile Section */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
                <h2 className="text-lg font-semibold text-gray-900 mb-5">
                    My Profile
                </h2>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">

                    <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-2xl font-bold text-blue-700">
                        {user?.username?.charAt(0).toUpperCase() || "M"}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 flex-1 w-full">

                        <div>
                            <p className="text-sm text-gray-500">
                                Username
                            </p>
                            <p className="font-medium text-gray-900 mt-1">
                                {user?.username || "N/A"}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Role
                            </p>
                            <p className="font-medium text-gray-900 mt-1">
                                {user?.role || "Manager"}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Account Status
                            </p>
                            <p className="font-medium text-green-600 mt-1">
                                Active
                            </p>
                        </div>

                    </div>
                </div>
            </div>

            {/* Employee Count */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8">
                <p className="text-sm text-gray-500">
                    Total Employees
                </p>

                <p className="text-3xl font-bold text-blue-600 mt-3">
                    {loading ? "..." : stats?.employees.total_employees ?? 0}
                </p>
            </div>

            {/* Error / Loading */}
            {loading && (
                <p className="text-gray-500 mb-6">
                    Loading dashboard statistics...
                </p>
            )}

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-6">
                    {error}
                </div>
            )}

            {/* Task Statistics */}
            <section className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-5">
                    Team Task Overview
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5">
                    {taskStats.map((stat) => (
                        <div
                            key={stat.title}
                            className="bg-white border border-gray-200 rounded-xl p-5"
                        >
                            <div className="flex items-center justify-between gap-2">
                                <p className="text-sm text-gray-500">
                                    {stat.title}
                                </p>

                                <span className={`p-2 rounded-lg ${stat.bg}`}>
                                    {stat.icon}
                                </span>
                            </div>

                            <p className={`text-3xl font-bold mt-4 ${stat.color}`}>
                                {loading ? "..." : Number(stat.value)}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Leave Statistics */}
            <section className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-5">
                    Employee Leave Overview
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    {leaveStats.map((stat) => (
                        <div
                            key={stat.title}
                            className="bg-white border border-gray-200 rounded-xl p-5"
                        >
                            <p className="text-sm text-gray-500">
                                {stat.title}
                            </p>

                            <p className={`text-3xl font-bold mt-4 ${stat.color}`}>
                                {loading ? "..." : Number(stat.value)}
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
