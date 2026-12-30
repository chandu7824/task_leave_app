
"use client";

import { useState } from "react";
import type { User } from "@/app/types/user";

interface UserFormProps {
    onSubmit: (user: {
        full_name: string;
        username: string;
        password: string;
        doj: string;
        role: User["role"];
    }) => Promise<void>;
    onCancel: () => void;
    loading: boolean;
}

export default function UserForm({
    onSubmit,
    onCancel,
    loading
}: UserFormProps) {

    const [form, setForm] = useState({
        full_name: "",
        username: "",
        password: "",
        email: "",
        doj: "",
        role: "Employee" as User["role"]
    });

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {

        e.preventDefault();

        await onSubmit(form);

    };

    return (

        <form
            onSubmit={handleSubmit}
            className="bg-white border border-gray-200 rounded-xl p-6 mb-6"
        >

            <h2 className="text-lg font-semibold text-gray-800 mb-5">
                Create New User
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* Full Name */}

                <div>
                    <label className="block mb-2 text-sm font-medium text-gray-800">
                        Full Name
                    </label>

                    <input
                        type="text"
                        required
                        value={form.full_name}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                full_name: e.target.value
                            })
                        }
                        placeholder="Enter full name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Username */}

                <div>
                    <label className="block mb-2 text-sm font-medium text-gray-800">
                        Username
                    </label>

                    <input
                        type="text"
                        required
                        minLength={3}
                        value={form.username}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                username: e.target.value
                            })
                        }
                        placeholder="Enter username"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Password */}

                <div>
                    <label className="block mb-2 text-sm font-medium text-gray-800">
                        Password
                    </label>

                    <input
                        type="password"
                        required
                        minLength={8}
                        value={form.password}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                password: e.target.value
                            })
                        }
                        placeholder="Enter temporary password"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Date of Joining */}

                <div>
                    <label className="block mb-2 text-sm font-medium text-gray-800">
                        Date of Joining
                    </label>

                    <input
                        type="date"
                        required
                        value={form.doj}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                doj: e.target.value
                            })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="block mb-2 text-sm font-medium text-gray-800">
                        Email
                    </label>

                    <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                email: e.target.value
                            })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Role */}

                <div>
                    <label className="block mb-2 text-sm font-medium text-gray-800">
                        Role
                    </label>

                    <select
                        value={form.role}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                role: e.target.value as User["role"]
                            })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg
                            bg-white text-gray-900
                            focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="Employee">Employee</option>
                        <option value="Manager">Manager</option>
                        <option value="Admin">Admin</option>
                    </select>
                </div>

            </div>

            {/* Buttons */}

            <div className="flex justify-end gap-3 mt-6">

                <button
                    type="button"
                    onClick={onCancel}
                    disabled={loading}
                    className="px-5 py-2.5 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Creating..." : "Create User"}
                </button>

            </div>

        </form>

    );

}
