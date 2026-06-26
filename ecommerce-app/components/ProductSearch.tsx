"use client";

import { useState } from "react";
import AddToCartButtonZustand from "@/components/AddToCartButtonZustand";
import { useProductSearch } from "@/hooks/use-product-search";

export default function ProductSearch() {
  const [search, setSearch] = useState("");
  const { data, isLoading, isError, error, isFetching } = useProductSearch(search);

  const products = data?.products ?? [];
  const hasMinimumQueryLength = search.trim().length >= 2;

  return (
    <section className="space-y-4 rounded-xl border border-zinc-300 p-4 dark:border-zinc-700">
      <div className="space-y-2">
        <h2 className="text-lg font-semibold">Search Products</h2>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by title or category"
          className="w-full rounded-md border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none ring-0 focus:border-zinc-500 dark:border-zinc-700"
        />
      </div>

      {!hasMinimumQueryLength && (
        <p className="text-sm text-zinc-500">Type at least 2 characters to search.</p>
      )}

      {hasMinimumQueryLength && isLoading && (
        <p className="text-sm text-zinc-500">Loading products...</p>
      )}

      {hasMinimumQueryLength && isFetching && !isLoading && (
        <p className="text-sm text-zinc-500">Updating results...</p>
      )}

      {hasMinimumQueryLength && isError && (
        <p className="text-sm text-red-600 dark:text-red-400">
          {error instanceof Error ? error.message : "Could not load products."}
        </p>
      )}

      {hasMinimumQueryLength && !isLoading && !isError && products.length === 0 && (
        <p className="text-sm text-zinc-500">No matching products found.</p>
      )}

      {hasMinimumQueryLength && !isLoading && !isError && products.length > 0 && (
        <ul className="space-y-3">
          {products.map((product) => (
            <li
              key={product.id}
              className="flex flex-col justify-between gap-3 rounded-md border border-zinc-200 p-3 sm:flex-row sm:items-center dark:border-zinc-800"
            >
              <div>
                <p className="font-medium">{product.name}</p>
                {product.category && (
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{product.category}</p>
                )}
                <p className="text-sm">₹{product.price}</p>
              </div>
              <AddToCartButtonZustand
                product={{
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  thumbnail: product.thumbnail,
                }}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
