"use client";

import CartIndicatorZustand from "@/components/CartIndicatorZustand";
import ProductSearch from "@/components/ProductSearch";
import { useCartStore, useCartTotal } from "@/stores/cart-store";

export default function CartDemo() {
  const items = useCartStore((state) => state.items);
  const subtotal = useCartTotal();
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);

  return (
    <section className="grid gap-4 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <ProductSearch />
      </div>

      <aside className="space-y-4 rounded-xl border border-zinc-300 p-4 dark:border-zinc-700 lg:col-span-2">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Cart</h2>
          <CartIndicatorZustand />
        </div>

        {items.length === 0 ? (
          <p className="text-sm text-zinc-500">Your cart is empty.</p>
        ) : (
          <ul className="space-y-2">
            {items.map((item) => (
              <li
                key={item.productId}
                className="flex items-center justify-between rounded-md border border-zinc-200 p-2 text-sm dark:border-zinc-800"
              >
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    Qty: {item.quantity} • ₹{item.price}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.productId)}
                  className="cursor-pointer rounded border border-zinc-300 px-2 py-1 text-xs hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between border-t border-zinc-200 pt-3 text-sm dark:border-zinc-800">
          <span>Subtotal</span>
          <strong>₹{subtotal}</strong>
        </div>

        <button
          type="button"
          onClick={clearCart}
          disabled={items.length === 0}
          className="w-full cursor-pointer rounded-md border border-zinc-300 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700"
        >
          Clear Cart
        </button>
      </aside>
    </section>
  );
}
