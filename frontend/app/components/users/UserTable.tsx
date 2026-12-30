

import type { User } from "@/app/types/user";

interface UserTableProps {
    users: User[];
    onDelete: (userId: number) => void;
    deletingId: number | null;
}

export default function UserTable({
    users,
    onDelete,
    deletingId
}: UserTableProps) {

    return (
        <div className="bg-white border border-gray-200 rounded-xl overflow-x-auto">

            <table className="w-full text-sm text-left">

                <thead className="bg-gray-50 text-gray-600">
                    <tr>
                        <th className="px-6 py-4">User ID</th>
                        <th className="px-6 py-4">Full Name</th>
                        <th className="px-6 py-4">Username</th>
                        <th className="px-6 py-4">Role</th>
                        <th className="px-6 py-4">Date of Joining</th>
                        <th className="px-6 py-4">Email</th>
                        <th className="px-6 py-4 text-center">Action</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">

                    {users.map((user) => (

                        <tr
                            key={user.user_id}
                            className="hover:bg-gray-50 transition"
                        >

                            <td className="px-6 py-4 text-gray-500">
                                #{user.user_id}
                            </td>

                            <td className="px-6 py-4 font-medium text-gray-800">
                                {user.full_name}
                            </td>

                            <td className="px-6 py-4 text-gray-600">
                                {user.username}
                            </td>

                            <td className="px-6 py-4">
                                <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                                    {user.role}
                                </span>
                            </td>

                            <td className="px-6 py-4 text-gray-600">
                                {user.doj
                                    ? new Date(user.doj).toLocaleDateString()
                                    : "N/A"}
                            </td>

                            <td className="px-6 py-4">
                                <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                                    {user.email}
                                </span>
                            </td>

                            <td className="px-6 py-4 text-center">

                                <button
                                    onClick={() => onDelete(user.user_id)}
                                    disabled={deletingId === user.user_id}
                                    className="text-red-600 hover:text-red-800 font-medium disabled:opacity-50"
                                >
                                    {deletingId === user.user_id
                                        ? "Deleting..."
                                        : "Delete"}
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            {users.length === 0 && (
                <div className="py-10 text-center text-gray-500">
                    No users found.
                </div>
            )}

        </div>
    );
}
