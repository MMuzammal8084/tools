import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ALL_TOOLS,
  CATEGORY_MAP,
  getRelatedTools,
  getToolByCategoryAndSlug,
} from "@/data/tools";
import { buildToolMetadata } from "@/lib/seo/metadata";
import {
  getBreadcrumbSchema,
  getToolStructuredData,
} from "@/lib/seo/json-ld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ToolWorkspace } from "@/components/tools/ToolWorkspace";
import { ToolSeoContent } from "@/components/seo/ToolSeoContent";

interface ToolPageProps {
  params: Promise<{ category: string; slug: string }>;
}

export function generateStaticParams() {
  return ALL_TOOLS.map((tool) => ({
    category: tool.category,
    slug: tool.slug,
  }));
}

export async function generateMetadata({
  params,
}: ToolPageProps): Promise<Metadata> {
  const { category: categorySlug, slug } = await params;
  const tool = getToolByCategoryAndSlug(categorySlug, slug);
  if (!tool) {
    return {};
  }
  const category = CATEGORY_MAP[tool.category];
  return buildToolMetadata(tool, category);
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { category: categorySlug, slug } = await params;
  const tool = getToolByCategoryAndSlug(categorySlug, slug);

  if (!tool) {
    notFound();
  }

  const category = CATEGORY_MAP[tool.category];
  const relatedTools = getRelatedTools(tool, 6);

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: category.name, href: `/${category.slug}` },
    { name: tool.name, href: `/${category.slug}/${tool.slug}` },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd
        data={[
          getBreadcrumbSchema(breadcrumbs),
          ...getToolStructuredData(tool, category),
        ]}
      />

      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-blue-100 dark:bg-blue-950 px-3 py-1 text-blue-700 dark:text-blue-300">
            {category.shortName}
          </span>
          <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-slate-600 dark:text-slate-300">
            {tool.processingMode === "client-side"
              ? "100% Client-Side Private"
              : tool.processingMode === "ai"
                ? "AI-Powered"
                : "Fast Online Processing"}
          </span>
          {tool.status === "new" && (
            <span className="rounded-full bg-emerald-100 dark:bg-emerald-950 px-3 py-1 text-emerald-700 dark:text-emerald-300">
              New Tool
            </span>
          )}
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {tool.name}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {tool.description}
        </p>
      </header>

      {/* Interactive Tool Workspace (lazy-loaded per tool slug) */}
      <section aria-label={`${tool.name} interactive workspace`}>
        <ToolWorkspace tool={tool} />
      </section>

      {/* Semantic SEO Content: How-To, Benefits, FAQ, Related Tools */}
      <ToolSeoContent
        tool={tool}
        category={category}
        relatedTools={relatedTools}
      />
    </div>
  );
}
