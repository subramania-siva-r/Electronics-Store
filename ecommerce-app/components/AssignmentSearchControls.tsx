"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type AssignmentSearchControlsProps = {
  initialQuery: string;
};

export default function AssignmentSearchControls({ initialQuery }: AssignmentSearchControlsProps) {
  const [query, setQuery] = useState(initialQuery);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const hasQuery = useMemo(() => query.trim().length > 0, [query]);

  function updateRoute(nextQuery: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (nextQuery.trim()) {
      params.set("query", nextQuery.trim());
    } else {
      params.delete("query");
    }

    params.set("page", "1");

    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateRoute(query);
  }

  function handleReset() {
    setQuery("");
    updateRoute("");
  }

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="w-full">
          <label htmlFor="assignment-query" className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Search products
          </label>
          <input
            id="assignment-query"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try: audio, office, wireless..."
            className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:ring-blue-900"
          />
        </div>

        <div className="flex gap-2 sm:pt-6">
          <button
            type="submit"
            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Search
          </button>
          <button
            type="button"
            onClick={handleReset}
            disabled={!hasQuery}
            className="rounded-xl border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Reset
          </button>
        </div>
      </form>
    </section>
  );
}
