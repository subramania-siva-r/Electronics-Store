"use client";

import { useHydration } from "@/hooks/use-hydration";
import { useCartCount } from "@/stores/cart-store";

export default function CartIndicatorZustand() {
  const isHydrated = useHydration();
  const totalItems = useCartCount();

  if (!isHydrated) {
    return (
      <div className="rounded-full border border-zinc-300 px-3 py-1 text-xs dark:border-zinc-700">
        Cart: --
      </div>
    );
  }

  return (
    <div className="rounded-full border border-zinc-300 px-3 py-1 text-xs dark:border-zinc-700">
      Cart: {totalItems}
    </div>
  );
}
