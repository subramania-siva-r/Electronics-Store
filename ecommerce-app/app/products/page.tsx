import ProductList from "@/components/ProductList";

type ProductsPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category } = await searchParams;

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Product Catalog</h1>
      {category ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Filtering by category: <span className="font-medium">{category}</span>
        </p>
      ) : null}
      <ProductList category={category} limit={20} />
    </div>
  );
}
