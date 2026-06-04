import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import { getCatalogDataParallel, normalizeCategory } from "@/lib/products";

type ProductListProps = {
  category?: string;
  limit?: number;
};

export default async function ProductList({ category, limit = 8 }: ProductListProps) {
  const { products, categories } = await getCatalogDataParallel(limit);
  const normalizedSelectedCategory = category ? normalizeCategory(category) : null;

  const filteredProducts = normalizedSelectedCategory
    ? products.filter(
        (product) => normalizeCategory(product.category) === normalizedSelectedCategory
      )
    : products;

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Products</h2>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Data source: DummyJSON API • Server fetched with ISR and parallel requests.
      </p>

      <div className="flex flex-wrap gap-2">
        {categories.slice(0, 8).map((category) => (
          <span
            key={category}
            className="rounded-full border border-zinc-300 px-2.5 py-1 text-xs text-zinc-700 dark:border-zinc-700 dark:text-zinc-300"
          >
            {category}
          </span>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <article
              key={product.id}
              className="rounded-lg border border-zinc-300 p-4 dark:border-zinc-700"
            >
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{product.description}</p>
              <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Category: {product.category}</p>
              <p className="mt-3 font-medium">₹{product.price}</p>

              <div className="mt-4 flex items-center gap-2">
                <Link
                  href={`/products/${product.id}`}
                  className="rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
                >
                  View Details
                </Link>
                <AddToCartButton
                  product={{ id: product.id, name: product.name, price: product.price }}
                />
              </div>
            </article>
          ))
        ) : (
          <p className="rounded-lg border border-dashed border-zinc-300 p-6 text-sm text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
            No products found for this category.
          </p>
        )}
      </div>
    </section>
  );
}
