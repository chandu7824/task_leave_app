

"use client";

import { useEffect, useMemo, useState } from "react";

import UserTable from "@/app/components/users/UserTable";
import type { User } from "@/app/types/user";
import UserForm from "@/app/components/users/UserForm";



export default function ManageUsersPage() {

    const [users, setUsers] = useState<User[]>([]);
    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [creating, setCreating] = useState(false);


    const handleCreateUser = async (formData: {
        full_name: string;
        username: string;
        password: string;
        doj: string;
        role: User["role"];
    }) => {

        try {

            setCreating(true);
            setError("");
            setSuccess("");

            const response = await fetch(
                "http://localhost:5001/api/users",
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
                    data.message || "Failed to create user"
                );
            }

            // Add newly created user to the table
            setUsers((previousUsers) => [
                data.user,
                ...previousUsers
            ]);

            setShowForm(false);

            setSuccess("User created successfully!");

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to create user"
            );

        } finally {

            setCreating(false);

        }

    };


    const fetchUsers = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await fetch(
                "http://localhost:5001/api/users",
                {
                    method: "GET",
                    credentials: "include",
                    cache: "no-store"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to fetch users"
                );
            }

            setUsers(data.users ?? []);

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const filteredUsers = useMemo(() => {

        const searchValue = search.toLowerCase().trim();

        return users.filter((user) =>
            user.full_name.toLowerCase().includes(searchValue) ||
            user.username.toLowerCase().includes(searchValue)
        );

    }, [users, search]);

    const handleDelete = async (userId: number) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmed) return;

        try {

            setDeletingId(userId);
            setError("");
            setSuccess("");

            const response = await fetch(
                `http://localhost:5001/api/users/${userId}`,
                {
                    method: "DELETE",
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to delete user"
                );
            }

            setUsers((previousUsers) =>
                previousUsers.filter(
                    (user) => user.user_id !== userId
                )
            );

            setSuccess("User deleted successfully.");

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to delete user"
            );

        } finally {

            setDeletingId(null);

        }

    };

    return (

        <div className="min-h-screen bg-gray-50 p-6 md:p-8">

            <div className="max-w-7xl mx-auto">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7">

                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Manage Users
                    </h1>

                    <p className="text-gray-500 text-sm mt-1">
                        View and manage registered users.
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
                >
                    {showForm ? "Close Form" : "+ Create User"}
                </button>

            </div>

                {showForm && (
                    <UserForm
                        onSubmit={handleCreateUser}
                        onCancel={() => setShowForm(false)}
                        loading={creating}
                    />
                )}
                <div className="relative mb-6 max-w-md">

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name or username..."
                        className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />

                    <svg
                        className="absolute left-3 top-3.5 w-4 h-4 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <circle cx="11" cy="11" r="7" strokeWidth="2" />
                        <path d="m16 16 4 4" strokeWidth="2" />
                    </svg>

                </div>

                {/* Notifications */}

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg mb-5 text-sm">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="bg-green-50 border border-green-200 text-green-700 p-3 rounded-lg mb-5 text-sm">
                        {success}
                    </div>
                )}

                {/* Users Table */}

                {loading ? (

                    <div className="bg-white rounded-xl p-10 text-center text-gray-500">
                        Loading users...
                    </div>

                ) : (

                    <UserTable
                        users={filteredUsers}
                        onDelete={handleDelete}
                        deletingId={deletingId}
                    />

                )}

            </div>

        </div>

    );

}
