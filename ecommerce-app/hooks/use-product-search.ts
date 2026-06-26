"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export type SearchProduct = {
  id: string;
  name: string;
  price: number;
  thumbnail: string;
  category?: string;
};

export interface SearchResponse {
  products: SearchProduct[];
};

export function useProductSearch(query: string) {
  const debouncedQuery = useDebounce(query, 300);

  return useQuery<SearchResponse>({
    queryKey: ["products", "search", debouncedQuery],
    queryFn: async () => {
      const response = await fetch(
        `/api/products/search?q=${encodeURIComponent(debouncedQuery)}`,
        {
          method: "GET",
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error("Search execution error encountered");
      }

      return (await response.json()) as SearchResponse;
    },
    enabled: debouncedQuery.length >= 2,
    placeholderData: (previousData) => previousData,
  });
}
