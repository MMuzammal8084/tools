"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { ToolCategory, ToolCategorySlug, ToolDefinition } from "@/types/tool";
import { ToolCard } from "@/components/tools/shared/ToolCard";

interface ToolDirectoryProps {
  categories: ToolCategory[];
  tools: ToolDefinition[];
}

export function ToolDirectory({ categories, tools }: ToolDirectoryProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    ToolCategorySlug | "all"
  >("all");
  const [onlyNew, setOnlyNew] = useState(false);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((tool) => {
      if (selectedCategory !== "all" && tool.category !== selectedCategory) {
        return false;
      }
      if (onlyNew && tool.status !== "new") {
        return false;
      }
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [tools, query, selectedCategory, onlyNew]);

  const groupedByCategory = useMemo(() => {
    return categories
      .map((cat) => ({
        category: cat,
        tools: filteredTools.filter((t) => t.category === cat.slug),
      }))
      .filter((group) => group.tools.length > 0);
  }, [categories, filteredTools]);

  return (
    <section id="all-tools" aria-label="Tools directory" className="mt-14">
      {/* Filter bar */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <label htmlFor="tool-search" className="sr-only">
              Search 67 free online tools
            </label>
            <input
              id="tool-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 67 tools (e.g. PDF merger, HEIC, Instagram post, QR code)..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              All ({tools.length})
            </button>
            {categories.map((cat) => {
              const count = tools.filter((t) => t.category === cat.slug).length;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    selectedCategory === cat.slug
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {cat.shortName} ({count})
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setOnlyNew((prev) => !prev)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                onlyNew
                  ? "bg-emerald-600 text-white"
                  : "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100"
              }`}
            >
              New Only (18)
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {groupedByCategory.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center">
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            No tools matched &ldquo;{query}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("all");
              setOnlyNew(false);
            }}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-14">
          {groupedByCategory.map(({ category, tools: categoryTools }) => (
            <div key={category.slug}>
              <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {category.name}{" "}
                    <span className="text-base font-medium text-slate-500">
                      ({categoryTools.length})
                    </span>
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {category.description}
                  </p>
                </div>
                <Link
                  href={`/${category.slug}`}
                  className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Open {category.shortName} Hub &rarr;
                </Link>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {categoryTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
