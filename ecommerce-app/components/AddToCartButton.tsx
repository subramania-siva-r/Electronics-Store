"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";

type AddToCartButtonProps = {
  product: {
    id: number;
    name: string;
    price: number;
  };
  className?: string;
};

export default function AddToCartButton({ product, className = "" }: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      className={`cursor-pointer rounded-lg bg-black px-3 py-2 text-sm font-medium text-white transition hover:opacity-90 dark:bg-white dark:text-black ${className}`.trim()}
    >
      {justAdded ? "Added ✓" : "Add to Cart"}
    </button>
  );
}
