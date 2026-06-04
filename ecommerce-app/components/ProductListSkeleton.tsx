type ProductListSkeletonProps = {
  count?: number;
};

export default function ProductListSkeleton({ count = 6 }: ProductListSkeletonProps) {
  return (
    <section className="space-y-4">
      <div className="h-8 w-36 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
      <div className="h-4 w-80 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />

      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: count }).map((_, index) => (
          <article
            key={`skeleton-${index}`}
            className="space-y-3 rounded-lg border border-zinc-300 p-4 dark:border-zinc-700"
          >
            <div className="h-5 w-2/3 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-4 w-full animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-4 w-16 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-9 w-28 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          </article>
        ))}
      </div>
    </section>
  );
}
