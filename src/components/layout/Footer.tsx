import Link from "next/link";
import {
  TOOL_CATEGORIES,
  TOOLS_BY_CATEGORY,
  getToolUrl,
} from "@/data/tools";
import { SITE_CONFIG } from "@/lib/seo/site-config";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand & Trust */}
          <div>
            <Link
              href="/"
              className="text-lg font-bold tracking-tight text-slate-900 dark:text-white"
            >
              {SITE_CONFIG.name}
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {SITE_CONFIG.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/about" className="hover:text-blue-600">
                  About
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-blue-600">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-blue-600">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-blue-600">
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>

          {/* Crawl-friendly category silos */}
          {TOOL_CATEGORIES.map((category) => {
            const featuredTools = TOOLS_BY_CATEGORY[category.slug].slice(0, 8);
            return (
              <div key={category.slug}>
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  <Link
                    href={`/${category.slug}`}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {category.name}
                  </Link>
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  {featuredTools.map((tool) => (
                    <li key={tool.slug}>
                      <Link
                        href={getToolUrl(tool)}
                        className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        {tool.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href={`/${category.slug}`}
                      className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      View all {TOOLS_BY_CATEGORY[category.slug].length} tools &rarr;
                    </Link>
                  </li>
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-10 border-t border-slate-200 dark:border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            &copy; 2026 {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>Built for speed, privacy, and search accessibility.</p>
        </div>
      </div>
    </footer>
  );
}
