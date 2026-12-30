"use client";

import { useEffect, useState } from "react";

import TaskStats from "@/app/components/tasks/TaskStats";
import TaskForm from "@/app/components/tasks/TaskForm";
import TaskTable from "@/app/components/tasks/TaskTable";

import type {
    Task,
    TaskStatus,
    TaskPriority,
    TaskFormData,
    TaskUser
} from "@/app/types/task";

export default function TasksPage() {

    const [tasks, setTasks] = useState<Task[]>([]);

    const [user, setUser] = useState<TaskUser | null>(null);

    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);

    const [showForm, setShowForm] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const role = user?.role?.toLowerCase() ?? "";

    const canManage = ["admin", "manager"].includes(role);

    // Fetch logged-in user and tasks
    useEffect(() => {

        const initialize = async () => {

            try {

                const userResponse = await fetch(
                    "http://localhost:5001/api/auth/me",
                    {
                        credentials: "include",
                        cache: "no-store"
                    }
                );

                if (!userResponse.ok) {
                    throw new Error("Unable to fetch user details");
                }

                const userData = await userResponse.json();

                const currentUser = userData.user ?? userData;

                setUser(currentUser);

                const taskResponse = await fetch(
                    "http://localhost:5001/api/tasks",
                    {
                        method: "GET",
                        credentials: "include",
                        cache: "no-store"
                    }
                );

                if (!taskResponse.ok) {
                    throw new Error("Unable to fetch tasks");
                }

                const taskData = await taskResponse.json();

                setTasks(taskData.tasks ?? []);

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

        initialize();

    }, []);

    // Create task
    const handleCreateTask = async (formData: TaskFormData) => {

        setCreating(true);
        setError("");
        setSuccess("");

        try {

            const response = await fetch(
                "http://localhost:5001/api/tasks",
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
                throw new Error(data.message || "Failed to create task");
            }

            setSuccess("Task created successfully!");

            setShowForm(false);

            // Refresh tasks
            await fetchTasks();

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to create task"
            );

        } finally {

            setCreating(false);

        }

    };

    // Fetch tasks
    const fetchTasks = async () => {

        const response = await fetch(
            "http://localhost:5001/api/tasks",
            {
                credentials: "include",
                cache: "no-store"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to refresh tasks");
        }

        const data = await response.json();

        setTasks(data.tasks ?? []);

    };

    // Update task
    const updateTask = async (
        taskId: number,
        updates: {
            status?: TaskStatus;
            priority?: TaskPriority;
        }
    ) => {

        setError("");
        setSuccess("");

        try {

            const response = await fetch(
                `http://localhost:5001/api/tasks/${taskId}`,
                {
                    method: "PATCH",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(updates)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to update task");
            }

            setSuccess("Task updated successfully!");

            await fetchTasks();

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to update task"
            );

        }

    };

    const handleStatusChange = (
        taskId: number,
        status: TaskStatus
    ) => {

        updateTask(taskId, { status });

    };

    const handlePriorityChange = (
        taskId: number,
        priority: TaskPriority
    ) => {

        updateTask(taskId, { priority });

    };

    if (loading) {

        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500">Loading tasks...</p>
            </div>
        );

    }

    return (

        <div className="min-h-screen bg-gray-50 p-6 md:p-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Tasks
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Manage and track your tasks.
                        </p>
                    </div>

                    {canManage && (

                        <button
                            onClick={() => setShowForm(!showForm)}
                            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
                        >
                            {showForm ? "Close Form" : "+ Create Task"}
                        </button>

                    )}

                </div>

                {/* Notifications */}

                {error && (

                    <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">
                        {error}
                    </div>

                )}

                {success && (

                    <div className="bg-green-100 text-green-700 p-4 rounded-lg mb-5">
                        {success}
                    </div>

                )}

                {/* Create Task Form */}

                {showForm && canManage && (

                    <TaskForm
                        onSubmit={handleCreateTask}
                        onCancel={() => setShowForm(false)}
                        loading={creating}
                    />

                )}

                {/* Task Statistics */}

                <TaskStats tasks={tasks} />

                {/* Task Table */}

                <div className="mb-5">

                    <h2 className="text-xl font-semibold text-gray-800">
                        All Tasks
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Logged in as: {user?.user_name} ({user?.role})
                    </p>

                </div>

                <TaskTable
                    tasks={tasks}
                    role={role}
                    onStatusChange={handleStatusChange}
                    onPriorityChange={handlePriorityChange}
                />

            </div>

        </div>

    );

}