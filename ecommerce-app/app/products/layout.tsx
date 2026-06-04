import type { Metadata } from "next";
import Link from "next/link";
import { getProductCategories } from "@/lib/products";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Products",
    description: "Browse product categories and discover items in our ecommerce catalog.",
    openGraph: {
      title: "Products | Ecommerce Learning App",
      description: "Browse product categories and discover items in our ecommerce catalog.",
      type: "website",
      url: "/products",
    },
  };
}

export default async function ProductsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const categories = await getProductCategories();

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="grid gap-8 md:grid-cols-[240px_1fr]">
        <aside className="h-fit rounded-xl border border-zinc-300 p-4 dark:border-zinc-700">
          <h2 className="mb-3 text-lg font-semibold">Categories</h2>
          <nav aria-label="Product categories">
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products" className="text-blue-600 hover:underline dark:text-blue-400">
                  All Products
                </Link>
              </li>
              {categories.slice(0, 12).map((category) => (
                <li key={category}>
                  <Link
                    href={`/products?category=${encodeURIComponent(category)}`}
                    className="text-blue-600 hover:underline dark:text-blue-400"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <section>{children}</section>
      </div>
    </main>
  );
}
