'use client'
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function AdminDashboard() {

    const {name} = useContext(AuthContext)
    return (
        <div>
            <p>Welcome {name}</p>
        </div>
    )
}