import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CATEGORY_MAP,
  TOOL_CATEGORIES,
  TOOLS_BY_CATEGORY,
  isValidCategorySlug,
} from "@/data/tools";
import { buildCategoryMetadata } from "@/lib/seo/metadata";
import {
  getBreadcrumbSchema,
  getCategoryCollectionSchema,
} from "@/lib/seo/json-ld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ToolCard } from "@/components/tools/shared/ToolCard";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return TOOL_CATEGORIES.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  if (!isValidCategorySlug(categorySlug)) {
    return {};
  }
  const category = CATEGORY_MAP[categorySlug];
  const tools = TOOLS_BY_CATEGORY[categorySlug];
  return buildCategoryMetadata(category, tools.length);
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;
  if (!isValidCategorySlug(categorySlug)) {
    notFound();
  }

  const category = CATEGORY_MAP[categorySlug];
  const tools = TOOLS_BY_CATEGORY[categorySlug];
  const existingCount = tools.filter((t) => t.status === "existing").length;
  const newCount = tools.filter((t) => t.status === "new").length;

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: category.name, href: `/${category.slug}` },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd
        data={[
          getBreadcrumbSchema(breadcrumbs),
          getCategoryCollectionSchema(category, tools),
        ]}
      />

      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-blue-100 dark:bg-blue-950 px-3 py-1 text-blue-700 dark:text-blue-300">
            {tools.length} Free Tools
          </span>
          <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-slate-600 dark:text-slate-300">
            {existingCount} Core + {newCount} New Additions
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {category.name}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {category.description}
        </p>
      </header>

      <section aria-label={`${category.name} list`} className="mt-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>
    </div>
  );
}
