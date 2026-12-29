import Link from "next/link";
import { TOOL_CATEGORIES } from "@/data/tools";
import { SITE_CONFIG } from "@/lib/seo/site-config";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 dark:text-white"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-extrabold text-white"
          >
            TV
          </span>
          <span>{SITE_CONFIG.name}</span>
        </Link>

        <nav aria-label="Primary categories" className="hidden md:flex items-center gap-1">
          {TOOL_CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/${category.slug}`}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
            >
              {category.shortName}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#all-tools"
            className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            67 Tools
          </Link>
        </div>
      </div>

      {/* Mobile horizontal category navigation */}
      <nav
        aria-label="Mobile categories"
        className="flex md:hidden items-center gap-2 overflow-x-auto border-t border-slate-100 dark:border-slate-800 px-4 py-2"
      >
        {TOOL_CATEGORIES.map((category) => (
          <Link
            key={category.slug}
            href={`/${category.slug}`}
            className="shrink-0 rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200"
          >
            {category.shortName}
          </Link>
        ))}
      </nav>
    </header>
  );
}
