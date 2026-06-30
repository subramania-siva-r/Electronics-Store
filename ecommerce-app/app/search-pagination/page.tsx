import Link from "next/link";
import AssignmentSearchControls from "@/components/AssignmentSearchControls";
import { ASSIGNMENT_PRODUCTS } from "@/lib/assignment-products";

const PAGE_SIZE = 6;

type SearchPaginationPageProps = {
  searchParams: Promise<{ query?: string; page?: string }>;
};

function getSafePage(page: string | undefined): number {
  const parsed = Number.parseInt(page ?? "1", 10);
  return Number.isNaN(parsed) || parsed < 1 ? 1 : parsed;
}

function buildPageHref(query: string, page: number) {
  const params = new URLSearchParams();

  if (query) {
    params.set("query", query);
  }

  params.set("page", String(page));
  return `/search-pagination?${params.toString()}`;
}

export default async function SearchPaginationPage({ searchParams }: SearchPaginationPageProps) {
  const params = await searchParams;
  const query = params.query?.trim() ?? "";
  const pageFromUrl = getSafePage(params.page);

  const filteredProducts = ASSIGNMENT_PRODUCTS.filter((product) => {
    if (!query) {
      return true;
    }

    const normalizedQuery = query.toLowerCase();
    return (
      product.title.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery)
    );
  });

  const totalResults = filteredProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / PAGE_SIZE));
  const currentPage = Math.min(pageFromUrl, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + PAGE_SIZE);

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white shadow-lg">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">
          Final Assignment
        </p>
        <h1 className="mt-2 text-3xl font-bold">Next.js Search & Pagination</h1>
        <p className="mt-2 max-w-3xl text-sm text-blue-50 sm:text-base">
          URL is the single source of truth using <span className="font-semibold">searchParams</span>
          : <span className="rounded bg-white/20 px-2 py-0.5">?query=...</span> and
          <span className="ml-1 rounded bg-white/20 px-2 py-0.5">&page=...</span>
        </p>
      </section>

      <AssignmentSearchControls initialQuery={query} />

      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex flex-col gap-2 border-b border-zinc-200 pb-4 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Showing <span className="font-semibold text-zinc-900 dark:text-zinc-100">{paginatedProducts.length}</span> of
            <span className="ml-1 font-semibold text-zinc-900 dark:text-zinc-100">{totalResults}</span> result(s)
          </p>
          <p className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
            Page {currentPage} of {totalPages}
          </p>
        </div>

        {paginatedProducts.length > 0 ? (
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedProducts.map((product) => (
              <li
                key={product.id}
                className="group rounded-xl border border-zinc-200 bg-zinc-50 p-4 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-700"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
                  {product.category}
                </p>
                <h2 className="mt-2 line-clamp-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  {product.title}
                </h2>
                <p className="mt-4 text-lg font-bold text-zinc-900 dark:text-zinc-100">₹{product.price}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-5 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center dark:border-zinc-700 dark:bg-zinc-900">
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">No products matched your search.</p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Try another keyword or reset the filter.</p>
          </div>
        )}

        <nav className="mt-6 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination Navigation">
          <Link
            href={buildPageHref(query, Math.max(1, currentPage - 1))}
            aria-disabled={currentPage === 1}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              currentPage === 1
                ? "pointer-events-none bg-zinc-100 text-zinc-400 dark:bg-zinc-800 dark:text-zinc-500"
                : "border border-zinc-300 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            }`}
          >
            Previous
          </Link>

          {pageNumbers.map((pageNumber) => (
            <Link
              key={pageNumber}
              href={buildPageHref(query, pageNumber)}
              className={`min-w-9 rounded-lg px-3 py-2 text-center text-sm font-semibold transition ${
                currentPage === pageNumber
                  ? "bg-blue-600 text-white"
                  : "border border-zinc-300 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              }`}
            >
              {pageNumber}
            </Link>
          ))}

          <Link
            href={buildPageHref(query, Math.min(totalPages, currentPage + 1))}
            aria-disabled={currentPage === totalPages}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              currentPage === totalPages
                ? "pointer-events-none bg-zinc-100 text-zinc-400 dark:bg-zinc-800 dark:text-zinc-500"
                : "border border-zinc-300 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            }`}
          >
            Next
          </Link>
        </nav>
      </section>
    </main>
  );
}
