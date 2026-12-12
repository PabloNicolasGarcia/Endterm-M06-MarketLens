
import { Product } from "../../product-types";

export default async function ProductDetailsPage( {params}: { params: Promise<{ id: string }> }) {

    let product: Product;
    try {
        const { id } = await params;
        const response = await fetch(`https://dummyjson.com/products/${id}`);

        if (!response.ok) {
            throw new Error('Error al cargar los detalles del producto');
        }
        product = await response.json();
    } catch {
        return (
            <p>Error al cargar los detalles del producto</p>
        )
    }

    return (
        <main>
            <h1>Detalles del producto {product.title}</h1>
            <p>Precio: {product.price}</p>
            <p>Rating: {product.rating}</p>
            <p>Categoría: {product.category}</p>
            <p>Stock: {product.stock}</p>
            <p>Descripción: {product.description}</p>
            <img src={product.thumbnail} alt={product.title} />
        </main>
    );
}