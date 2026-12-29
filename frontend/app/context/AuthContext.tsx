
'use client'

import { createContext, useState } from "react";

interface AuthContextType {
    name : string,
    setName: React.Dispatch<React.SetStateAction<string>>
}

export const AuthContext = createContext<AuthContextType>({name : "", setName: () => {}});

export default function AuthProvider({
    children
} : {
    children : React.ReactNode
}) {

    const [name, setName] = useState<string>("");

    return <AuthContext.Provider value={{name, setName}}>{children}</AuthContext.Provider>
}

