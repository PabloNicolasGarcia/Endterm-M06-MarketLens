"use client";

import { Product } from '@/app/product-types';
import ProductActions from './ProductActions';
import { useState } from 'react';

export default function ProductDetailClient({ product, categories }: { product: Product; categories: string[] }) {

    const [savedProduct, setSavedProduct] = useState(product);

    return (
        <div>
            <h1>Detalles del producto {savedProduct.title}</h1>
            <p>Precio: {savedProduct.price}</p>
            <p>Rating: {savedProduct.rating}</p>
            <p>Categoría: {savedProduct.category}</p>
            <p>Stock: {savedProduct.stock}</p>
            <p>Descripción: {savedProduct.description}</p>
            <img src={savedProduct.thumbnail} alt={savedProduct.title} />
            <ProductActions product={savedProduct} categories={categories} onProductSaved={setSavedProduct} />
        </div>
    );
}