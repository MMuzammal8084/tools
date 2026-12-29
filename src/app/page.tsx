import Link from "next/link";
import {
  ALL_TOOLS,
  CATALOG_STATS,
  TOOL_CATEGORIES,
  TOOLS_BY_CATEGORY,
} from "@/data/tools";
import { ToolDirectory } from "@/components/home/ToolDirectory";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="text-center max-w-4xl mx-auto">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/60 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
          {CATALOG_STATS.total} Free Browser Tools • {CATALOG_STATS.newAdditions}{" "}
          New High-Traffic Additions
        </span>
        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Free Online Image, PDF &amp; Social Media Tools
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          Edit photos, merge and sign PDFs, and create viral social media
          mockups right in your browser. Zero signups, zero watermarks, and
          privacy-first client-side speed.
        </p>

        {/* Category Hub Quick Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3 text-left">
          {TOOL_CATEGORIES.map((category) => {
            const count = TOOLS_BY_CATEGORY[category.slug].length;
            return (
              <Link
                key={category.slug}
                href={`/${category.slug}`}
                className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs hover:border-blue-500/60 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {category.name}
                  </h2>
                  <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {count}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                  {category.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Searchable SSR Directory of all 67 tools */}
      <ToolDirectory categories={TOOL_CATEGORIES} tools={ALL_TOOLS} />
    </div>
  );
}
