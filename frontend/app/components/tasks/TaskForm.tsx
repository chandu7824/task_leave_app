import { useState } from "react";
import type {
    TaskFormData,
    TaskPriority
} from "@/app/types/task";

interface TaskFormProps {
    onSubmit: (data: TaskFormData) => Promise<void>;
    onCancel: () => void;
    loading: boolean;
}

export default function TaskForm({
    onSubmit,
    onCancel,
    loading
}: TaskFormProps) {

    const [form, setForm] = useState<TaskFormData>({
        title: "",
        description: "",
        assigned_to: "",
        priority: "Medium",
        due_date: ""
    });

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        await onSubmit(form);
    };

    const today = new Date().toISOString().split("T")[0];

    return (

        <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8"
        >

            <h2 className="text-xl font-semibold text-gray-800 mb-5">
                Create New Task
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">
                        Task Title
                    </label>

                    <input
                        type="text"
                        required
                        value={form.title}
                        onChange={(e) =>
                            setForm({ ...form, title: e.target.value })
                        }
                        placeholder="Enter task title"
                        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">
                        Assign To (Username)
                    </label>

                    <input
                        type="text"
                        required
                        value={form.assigned_to}
                        onChange={(e) =>
                            setForm({ ...form, assigned_to: e.target.value })
                        }
                        placeholder="Enter employee username"
                        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">
                        Priority
                    </label>

                    <select
                        value={form.priority}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                priority: e.target.value as TaskPriority
                            })
                        }
                        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">
                        Due Date
                    </label>

                    <input
                        type="date"
                        required
                        min={today}
                        value={form.due_date}
                        onChange={(e) =>
                            setForm({ ...form, due_date: e.target.value })
                        }
                        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="md:col-span-2">

                    <label className="block text-sm font-medium mb-2 text-gray-700">
                        Description
                    </label>

                    <textarea
                        required
                        rows={3}
                        value={form.description}
                        onChange={(e) =>
                            setForm({ ...form, description: e.target.value })
                        }
                        placeholder="Enter task description"
                        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                </div>

            </div>

            <div className="flex justify-end gap-3 mt-6">

                <button
                    type="button"
                    onClick={onCancel}
                    className="px-5 py-2 rounded-lg border text-gray-600 hover:bg-gray-50"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Creating..." : "Create Task"}
                </button>

            </div>

        </form>
    );
}