import type { Metadata } from "next";
import { buildStaticPageMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site-config";

export const metadata: Metadata = buildStaticPageMetadata({
  title: "Terms of Use",
  description: `Terms of Use for ${SITE_CONFIG.name} free online image, PDF, and social media tools.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        Terms of Use
      </h1>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
        All tools on {SITE_CONFIG.name} are provided free of charge for lawful
        personal, educational, and creative use. Mockup and generator tools
        (such as social media post, chat, and receipt generators) are intended
        strictly for entertainment, design prototypes, and storytelling — never
        for impersonation, fraud, or harassment.
      </p>
    </article>
  );
}
