"use client";

import { useState } from "react";
import { useOptimisticCart } from "@/hooks/use-optimistic-cart";

type AddToCartButtonZustandProps = {
  product: {
    id: string;
    name: string;
    price: number;
    thumbnail: string;
  };
};

export default function AddToCartButtonZustand({ product }: AddToCartButtonZustandProps) {
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart, isAdding } = useOptimisticCart();

  const handleClick = () => {
    addToCart(
      {
        productId: product.id,
        name: product.name,
        price: product.price,
        thumbnail: product.thumbnail,
        quantity: 1,
      },
      {
        onSuccess: () => {
          setJustAdded(true);
          setTimeout(() => setJustAdded(false), 1000);
        },
      }
    );
  };

  return (
    <button
      type="button"
      disabled={isAdding}
      onClick={handleClick}
      className="cursor-pointer rounded-md bg-black px-3 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-black"
    >
      {isAdding ? "Adding..." : justAdded ? "Added ✓" : "Add to Cart"}
    </button>
  );
}
