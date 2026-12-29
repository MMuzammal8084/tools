import type { Metadata } from "next";
import { buildStaticPageMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site-config";

export const metadata: Metadata = buildStaticPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name}. Most tools process files locally in your browser without uploading them to external servers.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        Privacy Policy
      </h1>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
        At {SITE_CONFIG.name}, user privacy comes first. The vast majority of
        our image, PDF, and social media tools run 100% locally inside your web
        browser using client-side APIs (Canvas, WebAssembly, and File APIs).
      </p>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
        For tools that require temporary server or AI processing, uploaded
        files are processed solely to fulfill your request and are
        automatically deleted immediately afterward.
      </p>
    </article>
  );
}
