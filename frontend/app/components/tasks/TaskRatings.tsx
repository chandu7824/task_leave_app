
"use client";

import { useContext, useEffect, useState } from "react";
import { AuthContext } from "@/app/context/AuthContext";

interface TaskRatingProps {
    taskId: number;
    taskStatus: string;
}

interface RatingData {
    rating_id: number;
    task_id: number;
    rated_by: number;
    rating: number;
    feedback: string | null;
    created_at: string;
    rated_by_name: string;
}

export default function TaskRating({
    taskId,
    taskStatus
}: TaskRatingProps) {

    const { user } = useContext(AuthContext);

    const [ratingData, setRatingData] = useState<RatingData | null>(null);
    const [rating, setRating] = useState(0);
    const [feedback, setFeedback] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const canRate =
        user?.role === "Admin" || user?.role === "Manager";

    const fetchRating = async () => {
        try {
            const response = await fetch(
                `http://localhost:5001/api/task-ratings/${taskId}`,
                { credentials: "include" }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch rating");
            }

            setRatingData(data.ratings?.[0] ?? null);

        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRating();
    }, [taskId]);

    const submitRating = async () => {
        if (rating < 1 || rating > 5) {
            setError("Please select a rating between 1 and 5");
            return;
        }

        setSubmitting(true);
        setError("");

        try {
            const response = await fetch(
                `http://localhost:5001/api/task-ratings/${taskId}`,
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ rating, feedback })
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Rating submission failed");
            }

            await fetchRating();
            setShowForm(false);

        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Something went wrong"
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <span className="text-gray-500">Loading...</span>;
    }

    if (ratingData) {
        return (
            <div className="space-y-1">
                <p className="font-semibold text-gray-800">
                    {ratingData.rating}/5
                </p>

                <p className="text-xs text-gray-600">
                    {ratingData.feedback || "No feedback"}
                </p>

                <p className="text-xs text-gray-400">
                    Rated by {ratingData.rated_by_name}
                </p>
            </div>
        );
    }

    if (taskStatus !== "Completed") {
        return <span className="text-gray-400">Not available</span>;
    }

    if (!canRate) {
        return <span className="text-gray-400">Not rated</span>;
    }

    return (
        <div className="space-y-2">
            {!showForm ? (
                <button
                    onClick={() => setShowForm(true)}
                    className="bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700"
                >
                    Rate Task
                </button>
            ) : (
                <div className="w-56 space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                        Rating (1–5)
                    </label>

                    <select
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                        className="w-full border rounded-md p-2 text-gray-800 bg-white"
                    >
                        <option value={0}>Select rating</option>
                        <option value={1}>1 - Poor</option>
                        <option value={2}>2 - Below Average</option>
                        <option value={3}>3 - Average</option>
                        <option value={4}>4 - Good</option>
                        <option value={5}>5 - Excellent</option>
                    </select>

                    <textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Enter feedback (optional)"
                        rows={3}
                        className="w-full border rounded-md p-2 text-sm text-gray-800"
                    />

                    {error && (
                        <p className="text-red-500 text-xs">{error}</p>
                    )}

                    <div className="flex gap-2">
                        <button
                            onClick={submitRating}
                            disabled={submitting}
                            className="bg-blue-600 text-white px-3 py-1.5 rounded-md disabled:opacity-50"
                        >
                            {submitting ? "Submitting..." : "Submit"}
                        </button>

                        <button
                            onClick={() => {
                                setShowForm(false);
                                setError("");
                            }}
                            className="border px-3 py-1.5 rounded-md"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
