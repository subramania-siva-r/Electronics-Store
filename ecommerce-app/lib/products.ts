export type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
  inStock: boolean;
  category: string;
  rating: number;
  thumbnail: string;
};

type DummyJsonProduct = {
  id: number;
  title: string;
  price: number;
  description: string;
  stock: number;
  category: string;
  rating: number;
  thumbnail: string;
};

type DummyJsonProductsResponse = {
  products: DummyJsonProduct[];
};

type DummyJsonCategory =
  | string
  | {
      slug?: string;
      name?: string;
    };

export const REVALIDATE_SECONDS = 120;

const DUMMY_JSON_BASE_URL = "https://dummyjson.com";

const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Wireless Mouse",
    price: 799,
    description: "Ergonomic wireless mouse with silent click buttons.",
    inStock: true,
    category: "Accessories",
    rating: 4.4,
    thumbnail: "",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: 2499,
    description: "RGB backlit keyboard with blue switches.",
    inStock: true,
    category: "Accessories",
    rating: 4.6,
    thumbnail: "",
  },
  {
    id: 3,
    name: "USB-C Hub",
    price: 1499,
    description: "7-in-1 USB-C hub with HDMI and card reader.",
    inStock: false,
    category: "Connectivity",
    rating: 4.1,
    thumbnail: "",
  },
  {
    id: 4,
    name: "Noise Cancelling Headphones",
    price: 5999,
    description: "Over-ear wireless headphones with active noise cancellation.",
    inStock: true,
    category: "Audio",
    rating: 4.7,
    thumbnail: "",
  },
];

function mapProduct(product: DummyJsonProduct): Product {
  return {
    id: product.id,
    name: product.title,
    price: product.price,
    description: product.description,
    inStock: product.stock > 0,
    category: product.category,
    rating: product.rating,
    thumbnail: product.thumbnail,
  };
}

function formatCategoryLabel(category: string): string {
  return category
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function normalizeCategory(category: string): string {
  return category.trim().toLowerCase().replace(/[_\s]+/g, "-");
}

async function fetchWithIsr(url: string): Promise<Response> {
  return fetch(url, {
    next: { revalidate: REVALIDATE_SECONDS },
  });
}

function getFallbackProducts(limit = 8): Product[] {
  return FALLBACK_PRODUCTS.slice(0, limit);
}

function getFallbackCategories(): string[] {
  return Array.from(new Set(FALLBACK_PRODUCTS.map((item) => item.category))).map(
    formatCategoryLabel
  );
}

export async function getProducts(limit = 8): Promise<Product[]> {
  try {
    const response = await fetchWithIsr(`${DUMMY_JSON_BASE_URL}/products?limit=${limit}`);

    if (!response.ok) {
      console.warn("DummyJSON products request failed, using fallback data.");
      return getFallbackProducts(limit);
    }

    const data = (await response.json()) as DummyJsonProductsResponse;
    return data.products.map(mapProduct);
  } catch (error) {
    console.warn("Unable to fetch products from DummyJSON, using fallback data.", error);
    return getFallbackProducts(limit);
  }
}

export async function getProductById(id: number): Promise<Product | undefined> {
  try {
    const response = await fetchWithIsr(`${DUMMY_JSON_BASE_URL}/products/${id}`);

    if (response.status === 404) {
      return undefined;
    }

    if (!response.ok) {
      console.warn("DummyJSON product detail request failed, using fallback data.");
      return FALLBACK_PRODUCTS.find((item) => item.id === id);
    }

    const data = (await response.json()) as DummyJsonProduct;
    return mapProduct(data);
  } catch (error) {
    console.warn("Unable to fetch product details from DummyJSON, using fallback data.", error);
    return FALLBACK_PRODUCTS.find((item) => item.id === id);
  }
}

export async function getProductCategories(): Promise<string[]> {
  try {
    const response = await fetchWithIsr(`${DUMMY_JSON_BASE_URL}/products/categories`);

    if (!response.ok) {
      console.warn("DummyJSON categories request failed, using fallback data.");
      return getFallbackCategories();
    }

    const data = (await response.json()) as DummyJsonCategory[];
    return data.map((item) => {
      if (typeof item === "string") {
        return formatCategoryLabel(item);
      }

      return formatCategoryLabel(item.name ?? item.slug ?? "Unknown");
    });
  } catch (error) {
    console.warn("Unable to fetch categories from DummyJSON, using fallback data.", error);
    return getFallbackCategories();
  }
}

export async function getCatalogDataParallel(limit = 8) {
  const [products, categories] = await Promise.all([getProducts(limit), getProductCategories()]);
  return { products, categories };
}
