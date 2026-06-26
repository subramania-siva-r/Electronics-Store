"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CartItem, useCartStore } from "@/stores/cart-store";

interface AddToCartPayload extends Omit<CartItem, "quantity"> {
  quantity?: number;
}

type RollbackContext = {
  previousItems: ReturnType<typeof useCartStore.getState>["items"];
};

async function postCartMutation(payload: AddToCartPayload) {
  const numericProductId = Number(payload.productId);

  if (!Number.isInteger(numericProductId) || numericProductId <= 0) {
    throw new Error("Product id must be a positive integer string");
  }

  const response = await fetch("/api/cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      productId: numericProductId,
      quantity: payload.quantity ?? 1,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed server reconciliation");
  }

  return response.json();
}

export function useOptimisticCart() {
  const { addItem } = useCartStore();
  const queryClient = useQueryClient();

  const addMutation = useMutation<unknown, Error, AddToCartPayload, RollbackContext>({
    mutationFn: async (payload) => postCartMutation(payload),
    onMutate: async (payload) => {
      const previousItems = useCartStore.getState().items;

      addItem(payload);

      return { previousItems };
    },
    onError: (_error, _payload, context) => {
      if (context?.previousItems) {
        useCartStore.setState({ items: context.previousItems });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  return {
    addToCart: addMutation.mutate,
    isAdding: addMutation.isPending,
  };
}
