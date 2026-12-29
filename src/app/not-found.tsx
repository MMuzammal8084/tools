import Link from "next/link";
import { TOOL_CATEGORIES } from "@/data/tools";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        We couldn&apos;t find that tool
      </h1>
      <p className="mt-4 text-slate-600 dark:text-slate-400">
        Browse all 67 free browser-based tools by category or return to the
        homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
        >
          Back to All Tools
        </Link>
        {TOOL_CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/${cat.slug}`}
            className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {cat.shortName}
          </Link>
        ))}
      </div>
    </section>
  );
}
