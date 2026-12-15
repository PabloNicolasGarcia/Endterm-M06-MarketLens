"use client";

import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import LogoutButton from "./LogoutButton";
import LoginButton from "./LoginButton";
import CatalogButton from "./CatalogButton";
import { usePathname } from "next/navigation";

export default function SessionControl() {
    const auth = useContext(AuthContext);
    const pathname = usePathname();

    if (pathname === '/login') {
        return <CatalogButton />;
    }

    return (
        <div>
            {auth?.state.isAuthenticated ? <LogoutButton /> : <LoginButton />}
        </div>
    );
}