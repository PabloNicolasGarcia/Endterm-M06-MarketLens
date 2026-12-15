"use client";

import { Product } from "./product-types";
import { useState, createContext } from "react";

export type ProductEditsContextValue = {
  editedProducts: Partial<Record<number, Product>>;
  saveEditedProduct: (product: Product) => void;
  deletedProductsIds: number[];
  markProductDeleted: (productId: number) => void;
  catalogRevision: number;
};

export const ProductEditsContext = createContext<ProductEditsContextValue | null>(null);

export function ProductEditsProvider({ children }: { children: React.ReactNode }) {
  const [editedProducts, setEditedProducts] = useState<Partial<Record<number, Product>>>({});
  const [catalogRevision, setCatalogRevision] = useState(0);
  const [deletedProductsIds, setDeletedProductsIds] = useState<number[]>([]);

  const saveEditedProduct = (product: Product) => {
    setEditedProducts((prev) => ({ ...prev, [product.id]: product }));
    setCatalogRevision((prev) => prev + 1);
  };

  const markProductDeleted = (productId: number) => {
    setDeletedProductsIds((prev) => [...prev, productId]);
    setCatalogRevision((prev) => prev + 1);
  }

  return (
    <ProductEditsContext.Provider value={{ editedProducts, saveEditedProduct, catalogRevision, deletedProductsIds, markProductDeleted }}>
      {children}
    </ProductEditsContext.Provider>
  );
}