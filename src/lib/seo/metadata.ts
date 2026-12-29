import type { Metadata } from "next";
import { SITE_CONFIG } from "./site-config";
import type { ToolCategory, ToolDefinition } from "@/types/tool";

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_CONFIG.url}${normalized === "/" ? "" : normalized}`;
}

export function buildRootMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE_CONFIG.url),
    title: {
      default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
      template: `%s | ${SITE_CONFIG.name}`,
    },
    description: SITE_CONFIG.description,
    keywords: [...SITE_CONFIG.keywords],
    authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    applicationName: SITE_CONFIG.name,
    category: "technology",
    alternates: {
      canonical: "/",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: SITE_CONFIG.locale,
      url: SITE_CONFIG.url,
      siteName: SITE_CONFIG.name,
      title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
      description: SITE_CONFIG.description,
    },
    twitter: {
      card: "summary_large_image",
      site: SITE_CONFIG.twitterHandle,
      creator: SITE_CONFIG.twitterHandle,
      title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
      description: SITE_CONFIG.description,
    },
    verification: {
      google: SITE_CONFIG.googleSiteVerification || undefined,
      other: SITE_CONFIG.bingSiteVerification
        ? { "msvalidate.01": SITE_CONFIG.bingSiteVerification }
        : undefined,
    },
  };
}

export function buildCategoryMetadata(
  category: ToolCategory,
  toolCount: number
): Metadata {
  const path = `/${category.slug}`;
  const title = category.seoTitle;
  const description = category.metaDescription;

  return {
    title,
    description,
    keywords: [
      ...category.keywords,
      `free ${category.name.toLowerCase()}`,
      `online ${category.shortName.toLowerCase()} tools`,
    ],
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      url: absoluteUrl(path),
      title: `${title} (${toolCount} Free Tools) | ${SITE_CONFIG.name}`,
      description,
      siteName: SITE_CONFIG.name,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
    },
  };
}

export function buildToolMetadata(
  tool: ToolDefinition,
  category: ToolCategory
): Metadata {
  const path = `/${category.slug}/${tool.slug}`;

  return {
    title: tool.seoTitle,
    description: tool.metaDescription,
    keywords: [
      ...tool.keywords,
      tool.name.toLowerCase(),
      `free ${tool.name.toLowerCase()}`,
      `online ${tool.name.toLowerCase()}`,
    ],
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      url: absoluteUrl(path),
      title: `${tool.seoTitle} | ${SITE_CONFIG.name}`,
      description: tool.metaDescription,
      siteName: SITE_CONFIG.name,
    },
    twitter: {
      card: "summary_large_image",
      title: `${tool.seoTitle} | ${SITE_CONFIG.name}`,
      description: tool.metaDescription,
    },
  };
}

export function buildStaticPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      url: absoluteUrl(path),
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      siteName: SITE_CONFIG.name,
    },
  };
}
