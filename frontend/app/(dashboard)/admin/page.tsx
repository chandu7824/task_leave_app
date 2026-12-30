
'use client';

import { useContext } from "react";
import { AuthContext } from "@/app/context/AuthContext";
import Link from "next/link";

export default function AdminDashboard() {
    const { user } = useContext(AuthContext);

    const quickLinks = [
        {
            title: "Manage Tasks",
            description: "Create, assign and monitor tasks.",
            href: "/tasks",
            icon: "📋",
        },
        {
            title: "Manage Leaves",
            description: "Review and manage employee leave requests.",
            href: "/leaves",
            icon: "📅",
        },
        {
            title: "Manage Users",
            description: "View, create and manage user accounts.",
            href: "/admin/users",
            icon: "👥",
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-6 md:p-10">

            {/* Welcome Section */}
            <div className="mb-8">
                <p className="text-sm text-gray-500 mb-2">
                    Admin Dashboard
                </p>

                <h1 className="text-3xl font-bold text-gray-900">
                    Welcome back, {user?.username || "Admin"}!
                </h1>

                <p className="text-gray-500 mt-2">
                    Here's an overview of your workspace.
                </p>
            </div>

            {/* Profile Section */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
                <h2 className="text-lg font-semibold text-gray-900 mb-5">
                    Your Profile
                </h2>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">

                    <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-2xl font-bold text-blue-700">
                        {user?.username?.charAt(0).toUpperCase() || "A"}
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
                                {user?.role || "Admin"}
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

            {/* Quick Access */}
            <div>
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
            </div>

        </div>
    );
}
