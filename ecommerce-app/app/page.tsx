import { Suspense } from "react";
import Link from "next/link";
import ProductList from "@/components/ProductList";
import ProductListSkeleton from "@/components/ProductListSkeleton";

export const revalidate = 120;

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 px-6 py-10">
      <section className="rounded-xl border border-zinc-300 p-6 dark:border-zinc-700">
        <h1 className="text-3xl font-bold">Ecommerce Demo</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Server Components fetch and render products, while Client Components handle cart
          interactions.
        </p>
        <div className="mt-4 flex items-center gap-3">
          <Link
            href="/search-pagination"
            className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            Search & Pagination Assignment
          </Link>
          <span className="text-zinc-400">•</span>
          <Link href="/about" className="text-blue-600 hover:underline dark:text-blue-400">
            About
          </Link>
          <span className="text-zinc-400">•</span>
          <Link href="/login" className="text-blue-600 hover:underline dark:text-blue-400">
            Login
          </Link>
          <span className="text-zinc-400">•</span>
          <Link href="/state-demo" className="text-blue-600 hover:underline dark:text-blue-400">
            State Demo
          </Link>
          <span className="text-zinc-400">•</span>
          <Link
            href="/language-switcher"
            className="text-blue-600 hover:underline dark:text-blue-400"
          >
            Language Switcher
          </Link>
        </div>
      </section>

      <Suspense fallback={<ProductListSkeleton count={4} />}>
        <ProductList />
      </Suspense>
    </main>
  );
}
