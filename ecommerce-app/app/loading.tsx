export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 px-6 py-10">
      <section className="space-y-3 rounded-xl border border-zinc-300 p-6 dark:border-zinc-700">
        <div className="h-8 w-64 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-full animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
      </section>

      <section className="space-y-4">
        <div className="h-7 w-40 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <article
              key={`loading-card-${index}`}
              className="space-y-3 rounded-lg border border-zinc-300 p-4 dark:border-zinc-700"
            >
              <div className="h-5 w-2/3 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-4 w-full animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-9 w-28 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
