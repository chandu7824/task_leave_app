
'use client';

import Link from "next/link";
import { useContext } from "react";
import { AuthContext } from "@/app/context/AuthContext";
import LogoutButton from "./LogoutButton";

export default function Navbar() {
    const { user } = useContext(AuthContext);

    return (
        <nav className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">

                <h1 className="text-xl font-bold text-gray-900">
                    Task Management
                </h1>

                <div className="flex items-center gap-6">

                    {user?.role === "Admin" && (
                        <Link href="/admin/users">
                            Manage Users
                        </Link>
                    )}

                    {(user?.role === "Admin" ||
                      user?.role === "Manager" ||
                      user?.role === "Employee") && (
                        <Link href="/tasks">
                            Tasks
                        </Link>
                    )}

                    {(user?.role === "Admin" ||
                      user?.role === "Manager" ||
                      user?.role === "Employee") && (
                        <Link href="/leaves">
                            Leaves
                        </Link>
                    )}

                    {user?.role === "Manager" && (
                        <Link href="/manager">
                            Dashboard
                        </Link>
                    )}

                    {user?.role === "Employee" && (
                        <Link href="/employee">
                            Dashboard
                        </Link>
                    )}

                    {user?.role === "Admin" && (
                        <Link href="/admin">
                            Dashboard
                        </Link>
                    )}

                    <LogoutButton />

                </div>
            </div>
        </nav>
    );
}
