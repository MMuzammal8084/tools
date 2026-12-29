import type { MetadataRoute } from "next";
import { ALL_TOOLS, TOOL_CATEGORIES } from "@/data/tools";
import { absoluteUrl } from "@/lib/seo/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-30";

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/about"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: absoluteUrl("/privacy"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: absoluteUrl("/terms"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = TOOL_CATEGORIES.map(
    (category) => ({
      url: absoluteUrl(`/${category.slug}`),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    })
  );

  const toolRoutes: MetadataRoute.Sitemap = ALL_TOOLS.map((tool) => ({
    url: absoluteUrl(`/${tool.category}/${tool.slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: tool.status === "new" ? 0.85 : 0.8,
  }));

  return [...staticRoutes, ...categoryRoutes, ...toolRoutes];
}
