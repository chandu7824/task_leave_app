
'use client';

import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginProtect({
    children
}: {
    children: React.ReactNode
}) {

    const { user, loading } = useContext(AuthContext);
    const router = useRouter();

    useEffect(() => {
        if (!loading && user) {
            router.replace(`/${user.role.toLowerCase()}`);
        }
    }, [user, loading, router]);

    if (loading || user) {
        return null;
    }

    return <>{children}</>;
}
