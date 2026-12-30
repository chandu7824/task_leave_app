'use client'

import { useState, useContext } from "react";
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import LockIcon from '@mui/icons-material/Lock';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { AuthContext } from "../context/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginForm() {

    const [userName, setUserName] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [visibile, setVisible] = useState<boolean>(false);

    const router = useRouter();

    const {user, setUser} = useContext(AuthContext);

    const authenticate = async (e : React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(userName === "" || password === ""){
            alert("Username or password cannot be empty");
            return;
        }

        const response = await fetch("http://localhost:5001/api/auth/login", {
            method: "POST",
            credentials: "include",
            headers: {"Content-Type" : "application/json"},
            body: JSON.stringify({userName, password})
        });

        const data = await response.json();

        
        if (!response.ok || !data.success) {
            alert(data.message || "Invalid username or password");
            return;
        }

        setUser(data.user);

        router.replace(`/${data.user.role.toLowerCase()}`);
        
    }

    return(
        <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 px-4 py-8">

        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl shadow-slate-300/50 p-8 sm:p-10 border border-white">

            {/* Header */}
            <div className="text-center mb-9">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <LockIcon fontSize="large" />
            </div>

            <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
                Welcome Back
            </h1>

            <p className="text-sm text-slate-500 mt-2">
                Sign in to access your Task & Leave Tracker
            </p>
            </div>

            {/* Login Form */}
            <form onSubmit={authenticate} className="flex flex-col gap-6">

            {/* Username */}
            <div className="flex flex-col gap-2">
                <label htmlFor="user" className="text-sm font-semibold text-slate-700">
                Email or Username
                </label>

                <div className="relative">
                <AccountCircleIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                    type="text"
                    name="userName"
                    id="user"
                    value={userName}
                    required
                    placeholder="Enter your email or username"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    onChange={(e) => setUserName(e.target.value)}
                />
                </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
                <label htmlFor="password" className="text-sm font-semibold text-slate-700">
                Password
                </label>

                <div className="relative">
                <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                    type={visibile ? "text" : "password"}
                    name="password"
                    id="password"
                    value={password}
                    required
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-12 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    type="button"
                    onClick={() => setVisible(!visibile)}
                    aria-label={visibile ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors"
                >
                    {visibile ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </button>
                </div>
            </div>

            {/* Submit */}
            <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 py-3.5 mt-1 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-blue-600/30 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-blue-500/20"
            >
                Sign In
            </button>

            </form>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-slate-100">
            <p className="text-center text-xs text-slate-400">
                Task & Leave Tracker
            </p>
            </div>

        </div>
        </div>
    )
}