"use client";

import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
    const auth = useContext(AuthContext);
    const router = useRouter();

    if (!auth?.state.isAuthenticated) {
        return null;    
    }

    return (
        <button onClick={() => {
            auth?.dispatch({ type: 'LOGOUT' });
            router.replace('/login');
        }}>
            Cerrar sesión
        </button>
    );

}

