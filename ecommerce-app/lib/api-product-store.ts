export type ApiProduct = {
  id: number;
  title: string;
  category: string;
  price: number;
  inStock: boolean;
};

const products: ApiProduct[] = [
  { id: 1, title: "Wireless Mouse", category: "Accessories", price: 799, inStock: true },
  { id: 2, title: "Mechanical Keyboard", category: "Accessories", price: 2499, inStock: true },
  { id: 3, title: "USB-C Hub", category: "Connectivity", price: 1499, inStock: false },
  { id: 4, title: "Noise Cancelling Headphones", category: "Audio", price: 5999, inStock: true },
];

export function getAllProducts(): ApiProduct[] {
  return products;
}

export function getProductById(productId: number): ApiProduct | undefined {
  return products.find((product) => product.id === productId);
}

export function updateProductById(
  productId: number,
  updates: Partial<Omit<ApiProduct, "id">>
): ApiProduct | undefined {
  const product = getProductById(productId);

  if (!product) {
    return undefined;
  }

  Object.assign(product, updates);
  return product;
}
