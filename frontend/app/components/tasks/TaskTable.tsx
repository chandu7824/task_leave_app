import type {
    Task,
    TaskStatus,
    TaskPriority
} from "@/app/types/task";

import TaskRating from "./TaskRatings";

interface TaskTableProps {
    tasks: Task[];
    role: string;
    onStatusChange: (taskId: number, status: TaskStatus) => void;
    onPriorityChange: (taskId: number, priority: TaskPriority) => void;
}

export default function TaskTable({
    tasks,
    role,
    onStatusChange,
    onPriorityChange
}: TaskTableProps) {

    const canManage = ["admin", "manager"].includes(role.toLowerCase());

    const statusColors: Record<TaskStatus, string> = {
        "Pending": "bg-yellow-100 text-yellow-700",
        "In Progress": "bg-blue-100 text-blue-700",
        "Completed": "bg-green-100 text-green-700",
        "Cancelled": "bg-red-100 text-red-700"
    };

    const priorityColors: Record<TaskPriority, string> = {
        "Low": "text-green-600",
        "Medium": "text-yellow-600",
        "High": "text-red-600"
    };

    if (tasks.length === 0) {
        return (
            <div className="bg-white rounded-xl p-10 text-center shadow-sm">
                <p className="text-gray-500">No tasks found.</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">

            <table className="w-full text-sm text-left">

                <thead className="bg-gray-50 text-gray-600">
                    <tr>
                        <th className="p-4">Task</th>
                        <th className="p-4">Assigned To</th>
                        <th className="p-4">Assigned By</th>
                        <th className="p-4">Priority</th>
                        <th className="p-4">Due Date</th>
                        <th className="p-4">Status</th>
                        <th className="px-4 py-3 text-left"> Rating </th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">

                    {tasks.map((task) => (

                        <tr key={task.task_id} className="hover:bg-gray-50">

                            <td className="p-4 min-w-48">
                                <p className="font-semibold text-gray-800">
                                    {task.title}
                                </p>

                                <p className="text-gray-500 text-xs mt-1">
                                    {task.description}
                                </p>
                            </td>

                            <td className="p-4 text-gray-700">
                                {task.assigned_to_name}
                            </td>

                            <td className="p-4 text-gray-700">
                                {task.assigned_by_name}
                            </td>

                            <td className="p-4">

                                {canManage ? (

                                    <select
                                        value={task.priority}
                                        onChange={(e) =>
                                            onPriorityChange(
                                                task.task_id,
                                                e.target.value as TaskPriority
                                            )
                                        }
                                        className={`font-semibold bg-transparent outline-none ${priorityColors[task.priority]}`}
                                    >
                                        <option value="Low">Low</option>
                                        <option value="Medium">Medium</option>
                                        <option value="High">High</option>
                                    </select>

                                ) : (

                                    <span className={`font-semibold ${priorityColors[task.priority]}`}>
                                        {task.priority}
                                    </span>

                                )}

                            </td>

                            <td className="p-4 text-gray-600 whitespace-nowrap">
                                {new Date(task.due_date).toLocaleDateString()}
                            </td>

                            <td className="p-4">

                                <select
                                    value={task.status}
                                    onChange={(e) =>
                                        onStatusChange(
                                            task.task_id,
                                            e.target.value as TaskStatus
                                        )
                                    }
                                    className={`px-3 py-2 rounded-full text-xs font-semibold outline-none ${statusColors[task.status]}`}
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>

                            </td>

                            <td className="px-4 py-3">
                                <TaskRating
                                    taskId={task.task_id}
                                    taskStatus={task.status}
                                />
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}