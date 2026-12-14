"use client";

import { Product } from "@/app/product-types";
import { AuthContext } from "../../AuthContext";
import { useContext, useState, type SyntheticEvent } from "react";
import { url } from "inspector/promises";





export default function ProductActions({ product, categories, onProductSaved }: { product: Product; categories: string[]; onProductSaved: (updatedProduct: Product) => void }) {
    const auth = useContext(AuthContext);

    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState({ 
        title: product.title, 
        price: String(product.price), 
        description: product.description,
        stock: String(product.stock),
        rating: String(product.rating),
        category: product.category,
        thumbnail: product.thumbnail
    });
    const [saving, setSaving] = useState(false);

    if (!auth?.state.isAuthenticated) {
        return null;    
    }

    async function handleSave(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();

        if (draft.price.trim() === '') {
            alert('El precio no puede estar vacío');
            return;
        }
        if (draft.title.trim() === '') {
            alert('El nombre del producto no puede estar vacío');
            return;
        }
        if (draft.description.trim() === '') {
            alert('La descripción del producto no puede estar vacía');
            return;
        }
        if (draft.stock.trim() === '') {
            alert('El stock no puede estar vacío');
            return;
        }
        if (draft.rating.trim() === '') {
            alert('La calificación no puede estar vacía');
            return;
        }

        try {
            const price = Number(draft.price);
            if (!Number.isFinite(price) || price <= 0) {
                alert('Valor inválido para el precio. Debe ser un número positivo.');
                return;
            }

            const stock = Number(draft.stock);
            if (!Number.isInteger(stock) || stock < 0) {
                alert('Valor inválido para el stock. Debe ser un número entero no negativo.');
                return;
            }

            const rating = Number(draft.rating);
            if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
                alert('Valor inválido para la calificación. Debe ser un número entre 0 y 5.');
                return;
            }

            if (draft.thumbnail.trim() === '') {
                alert('La URL de la imagen no puede estar vacía');
                return;
            }

            let url: URL;
            try {
                url = new URL(draft.thumbnail);
            } catch {
                alert('La URL de la imagen no es válida');
                return;
            }
            if (url.protocol !== 'http:' && url.protocol !== 'https:') {
                alert('La URL de la imagen debe ser válida y comenzar con http o https');
                return;
            }

            setSaving(true);

            const response = await fetch(`https://dummyjson.com/products/${product.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    title: draft.title, 
                    price: price, 
                    description: draft.description, 
                    stock: stock, 
                    rating: rating,
                    category: draft.category,
                    thumbnail: url.href
                })
            });
            if (!response.ok) {
                throw new Error('Error al actualizar el producto');
            }
            const data = await response.json();
            onProductSaved(data);
            setDraft({ 
                title: data.title, 
                price: String(data.price), 
                description: data.description, 
                stock: String(data.stock), 
                rating: String(data.rating), 
                category: data.category,
                thumbnail: data.thumbnail
            });
            setEditing(false);
        } catch (error) {
            alert('Error al guardar los cambios: ' + (error instanceof Error ? error.message : String(error)));
        } finally {
            setSaving(false);
        }
    }

    return (
        <div>
            <button onClick={() => {
                
            }}>
                Eliminar producto
            </button>
            <button onClick={() => {
                setEditing(true);
            }}>
                Editar producto
            </button>

            {editing && (
                <div>
                    <h3>Editar producto {product.title}</h3>
                    <form onSubmit={handleSave}>
                        <label htmlFor="title">Nombre del producto:</label>
                        <input
                            type="text"
                            id="title"
                            value={draft.title}
                            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                        />
                        <label htmlFor="price">Precio:</label>
                        <input
                            type="number"
                            id="price"
                            step="0.01"
                            value={draft.price}
                            onChange={(e) => setDraft({ ...draft, price: e.target.value })}
                        />
                        <label htmlFor="description">Descripción:</label>
                        <textarea
                            id="description"
                            value={draft.description}
                            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                        />
                        <label htmlFor="stock">Stock:</label>
                        <input
                            type="number"
                            id="stock"
                            value={draft.stock}
                            onChange={(e) => setDraft({ ...draft, stock: e.target.value })}
                        />
                        <label htmlFor="rating">Puntuación:</label>
                        <input
                            type="number"
                            id="rating"
                            step="0.01"
                            min="0"
                            max="5"
                            value={draft.rating}
                            onChange={(e) => setDraft({ ...draft, rating: e.target.value })}
                        />
                        <label htmlFor="category">
                            Categoría:
                            <select
                                id="category"
                                value={draft.category}
                                onChange={(e) => {
                                    const category = e.target.value;
                                    setDraft((current) => ({ ...current, category }));
                                }}
                            >
                                {categories.map((category) => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>                            
                        </label>
                        <img src={draft.thumbnail} alt={draft.title} style={{ width: '100px', height: '100px' }} />
                        <label htmlFor="thumbnail">URL de la imagen:</label>
                        <input
                            type="text"
                            id="thumbnail"
                            value={draft.thumbnail}
                            onChange={(e) => setDraft({ ...draft, thumbnail: e.target.value })}
                        />
                        <button type="submit" disabled={saving}>
                            {saving ? 'Guardando...' : 'Guardar cambios'}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}