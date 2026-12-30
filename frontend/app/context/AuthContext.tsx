
'use client'

import { createContext, useState, useEffect } from "react";

interface User {
    userId : number,
    username : string,
    role : "Manager" | "Employee" | "Admin"
}

interface AuthContextType {
    user : User | null,
    loading : boolean,
    setUser : (user : User | null) => void 
}

export const AuthContext = createContext<AuthContextType>({user : null, loading : false, setUser: () => {}});

export default function AuthProvider({
    children
} : {
    children : React.ReactNode
}) {

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkSession = async () => {
            try {
                const response = await fetch("http://localhost:5001/api/auth/me", {method: "GET", credentials: "include", cache: "no-store"});

                if(response.ok){
                    const data = await response.json();
                    setUser(data.user)
                } else {
                    setUser(null)
                }

            } catch (error) {
                console.error("Session check failed");
                setUser(null);
            } finally {
                setLoading(false);
            }
        }

        checkSession();
    }, [])

    return <AuthContext.Provider value={{user, loading, setUser}}>{children}</AuthContext.Provider>
}

