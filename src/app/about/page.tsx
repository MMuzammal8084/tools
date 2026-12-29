import type { Metadata } from "next";
import { buildStaticPageMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site-config";
import { CATALOG_STATS } from "@/data/tools";

export const metadata: Metadata = buildStaticPageMetadata({
  title: "About Us",
  description: `Learn how ${SITE_CONFIG.name} delivers ${CATALOG_STATS.total} fast, free, and privacy-first browser tools for images, PDFs, and social media.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        About {SITE_CONFIG.name}
      </h1>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
        {SITE_CONFIG.name} is a unified collection of {CATALOG_STATS.total} free
        web utilities spanning Image &amp; Photo editing, PDF &amp; Document
        workflows, and Social Media &amp; Viral generators.
      </p>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
        Every tool is designed to run as fast as possible with client-side
        browser processing wherever feasible — meaning your files stay private
        on your device, pages load instantly, and there are never forced
        signups or watermarks.
      </p>
    </article>
  );
}
