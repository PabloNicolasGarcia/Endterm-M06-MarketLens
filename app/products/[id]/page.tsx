
import { apiBaseUrl } from "../../api-config";
import { Product } from "../../product-types";
import Link from "next/link";
import ProductDetailClient from "./ProductDetailClient";

export default async function ProductDetailsPage( {params}: { params: Promise<{ id: string }> }) {

    let categories: string[];
    let product: Product;

    const { id } = await params;
        if (!/^[0-9]+$/.test(id) || Number(id) <= 0) {
            return (
                <p>ID de producto inválido</p>
            );
        }

    try {

        const response = await fetch(`${apiBaseUrl}/products/${id}`);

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
        const categoriesResponse = await fetch(`${apiBaseUrl}/products/category-list`);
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