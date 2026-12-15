"use client";

import { apiBaseUrl } from "@/app/api-config";
import { useContext, useState } from "react";
import { AuthContext } from "./AuthContext";

export default function DeleteProductButton({ productId, onDelete }: { productId: number; onDelete: () => void }) {

    const auth = useContext(AuthContext);
    const [deleting, setDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState<string | null>(null);
    const token = auth?.state.token;

    if (!auth?.state.isAuthenticated || !token) {
        return null;    
    }

    const handleDelete = async () => {
        setDeleteError(null);
        setDeleting(true);
        try {
            const response = await fetch(`${apiBaseUrl}/products/${productId}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                throw new Error("Error al eliminar el producto");
            }
            onDelete();
        } catch {
            setDeleteError("No se pudo eliminar el producto, vuelve a intentarlo más tarde.");
        } finally {
            setDeleting(false);
        }
    };

    return (
        <>
            <button onClick={handleDelete} disabled={deleting}>
                {deleting ? 'Eliminando...' : 'Eliminar producto'}
            </button>
            {deleteError && <p role="alert">{deleteError}</p>}
        </>
    );
}