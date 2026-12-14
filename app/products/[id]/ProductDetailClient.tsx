"use client";

import { Product } from '@/app/product-types';
import ProductActions from './ProductActions';
import { useContext } from 'react';
import { ProductEditsContext } from '@/app/ProductEditsContext';

export default function ProductDetailClient({ product, categories }: { product: Product; categories: string[] }) {

    const productEdits = useContext(ProductEditsContext);
    const savedProduct = productEdits?.editedProducts[product.id] ?? product;

    return (
        <div>
            <h1>Detalles del producto {savedProduct.title}</h1>
            <p>Precio: {savedProduct.price}</p>
            <p>Rating: {savedProduct.rating}</p>
            <p>Categoría: {savedProduct.category}</p>
            <p>Stock: {savedProduct.stock}</p>
            <p>Descripción: {savedProduct.description}</p>
            <img src={savedProduct.thumbnail} alt={savedProduct.title} />
            <ProductActions product={savedProduct} categories={categories} 
                onProductSaved={(updatedProduct) => { productEdits?.saveEditedProduct(updatedProduct); }} />
        </div>
    );
}