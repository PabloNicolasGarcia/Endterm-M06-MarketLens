
import { Product } from "../../product-types";
import Link from "next/link";
import ProductDetailClient from "./ProductDetailClient";

export default async function ProductDetailsPage( {params}: { params: Promise<{ id: string }> }) {

    let categories: string[];
    let product: Product;
    try {

        const { id } = await params;
        if (!/^[0-9]+$/.test(id) || Number(id) <= 0) {
            return (
                <p>ID de producto inválido</p>
            );
        }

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

    try {
        const categoriesResponse = await fetch('https://dummyjson.com/products/category-list');
        if (!categoriesResponse.ok) {
            throw new Error('Error al cargar las categorías');
        }
        categories = await categoriesResponse.json();
    } catch {
        categories = [product.category];
    }

    return (
        <main>
            <Link href="/">Volver al catálogo</Link>
            <ProductDetailClient product={product} categories={categories} />
        </main>
    );
}