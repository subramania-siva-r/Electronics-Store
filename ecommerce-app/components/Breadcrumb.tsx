"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type BreadcrumbProps = {
  className?: string;
  homeLabel?: string;
  separator?: string;
  labelMap?: Record<string, string>;
  hideOnHome?: boolean;
};

function formatSegmentLabel(segment: string): string {
  return decodeURIComponent(segment)
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function Breadcrumb({
  className = "",
  homeLabel = "Home",
  separator = "/",
  labelMap = {},
  hideOnHome = true,
}: BreadcrumbProps) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (hideOnHome && segments.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className={`text-sm text-zinc-600 dark:text-zinc-400 ${className}`.trim()}
    >
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          {segments.length === 0 ? (
            <span aria-current="page" className="font-medium text-zinc-900 dark:text-zinc-100">
              {homeLabel}
            </span>
          ) : (
            <Link href="/" className="hover:underline">
              {homeLabel}
            </Link>
          )}
        </li>

        {segments.map((segment, index) => {
          const isLast = index === segments.length - 1;
          const href = `/${segments.slice(0, index + 1).join("/")}`;
          const label = labelMap[segment] ?? formatSegmentLabel(segment);

          return (
            <li key={href} className="flex items-center gap-2">
              <span aria-hidden="true" className="text-zinc-400">
                {separator}
              </span>

              {isLast ? (
                <span aria-current="page" className="font-medium text-zinc-900 dark:text-zinc-100">
                  {label}
                </span>
              ) : (
                <Link href={href} className="hover:underline">
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}