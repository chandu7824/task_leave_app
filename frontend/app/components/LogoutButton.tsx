'use client';

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "../context/AuthContext";

export default function LogoutButton() {
    const router = useRouter();
    const { setUser } = useContext(AuthContext);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const handleLogout = async () => {
        setIsLoggingOut(true);

        try {
            const response = await fetch(
                "http://localhost:5001/api/auth/logout",
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Unable to log out");
            }

            setUser(null);
            router.replace("/login");
        } catch (error) {
            console.error("Logout error:", error);
            alert(error instanceof Error ? error.message : "Unable to log out");
        } finally {
            setIsLoggingOut(false);
        }
    };

    return (
        <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="px-4 py-2 rounded-lg text-sm font-semibold
            text-red-600 border border-red-200 bg-white
            hover:bg-red-50 hover:border-red-300
            transition-all duration-200 disabled:opacity-50">
            {isLoggingOut ? "Logging out..." : "Logout"}
        </button>
    );
}