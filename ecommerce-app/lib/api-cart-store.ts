export type CartItem = {
  productId: number;
  quantity: number;
};

const cartItems: CartItem[] = [];

export function getCartItems(): CartItem[] {
  return cartItems;
}

export function getCartTotalItems(): number {
  return cartItems.reduce((sum, item) => sum + item.quantity, 0);
}

export function upsertCartItem(productId: number, quantity: number): CartItem[] {
  const existingItem = cartItems.find((item) => item.productId === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cartItems.push({ productId, quantity });
  }

  return cartItems;
}

export function removeCartItemByProductId(productId: number): CartItem | undefined {
  const index = cartItems.findIndex((item) => item.productId === productId);

  if (index === -1) {
    return undefined;
  }

  const [removed] = cartItems.splice(index, 1);
  return removed;
}
