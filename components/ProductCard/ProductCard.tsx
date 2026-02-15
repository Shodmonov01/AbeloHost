"use client";

import React from "react";
import Image from "next/image";
import type { Product } from "@/lib/api/types";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import styles from "./ProductCard.module.scss";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isAuthenticated } = useAuthStore();
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = React.useState(false);

  const handleAddToCart = React.useCallback(() => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }, [addItem, product]);

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={product.thumbnail}
          alt={product.title}
          width={200}
          height={200}
          className={styles.image}
        />
      </div>
      <span className={styles.category}>{product.category}</span>
      <h3 className={styles.title}>{product.title}</h3>
      <span className={styles.price}>${product.price.toFixed(2)}</span>
      {isAuthenticated() && (
        <button
          type="button"
          className={styles.addToCart}
          onClick={handleAddToCart}
        >
          {added ? "Added!" : "Add to cart"}
        </button>
      )}
    </article>
  );
};
