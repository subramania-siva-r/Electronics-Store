import ProductGallery from "@/components/ProductGallery";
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

      {filteredProducts.length > 0 ? (
        <ProductGallery products={filteredProducts} />
      ) : (
        <p className="rounded-lg border border-dashed border-zinc-300 p-6 text-sm text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
          No products found for this category.
        </p>
      )}
    </section>
  );
}
