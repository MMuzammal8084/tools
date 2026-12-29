import { IMAGE_TOOLS } from "./image-tools";
import { PDF_TOOLS } from "./pdf-tools";
import { SOCIAL_TOOLS } from "./social-tools";
import {
  TOOL_CATEGORIES,
  CATEGORY_MAP,
  isValidCategorySlug,
} from "./categories";
import type { ToolCategorySlug, ToolDefinition } from "@/types/tool";

export { TOOL_CATEGORIES, CATEGORY_MAP, isValidCategorySlug };
export { IMAGE_TOOLS, PDF_TOOLS, SOCIAL_TOOLS };

export const ALL_TOOLS: ToolDefinition[] = [
  ...IMAGE_TOOLS,
  ...PDF_TOOLS,
  ...SOCIAL_TOOLS,
];

export const TOOLS_BY_CATEGORY: Record<ToolCategorySlug, ToolDefinition[]> = {
  "image-tools": IMAGE_TOOLS,
  "pdf-tools": PDF_TOOLS,
  "social-media-tools": SOCIAL_TOOLS,
};

const TOOL_BY_SLUG_MAP = new Map<string, ToolDefinition>(
  ALL_TOOLS.map((tool) => [tool.slug, tool])
);

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOL_BY_SLUG_MAP.get(slug);
}

export function getToolByCategoryAndSlug(
  category: string,
  slug: string
): ToolDefinition | undefined {
  const tool = TOOL_BY_SLUG_MAP.get(slug);
  if (!tool || tool.category !== category) {
    return undefined;
  }
  return tool;
}

export function getToolUrl(tool: Pick<ToolDefinition, "category" | "slug">): string {
  return `/${tool.category}/${tool.slug}`;
}

/**
 * Returns semantically related tools in the same category for strong internal linking.
 */
export function getRelatedTools(
  tool: ToolDefinition,
  limit = 6
): ToolDefinition[] {
  if (tool.relatedSlugs && tool.relatedSlugs.length > 0) {
    const explicit = tool.relatedSlugs
      .map((s) => TOOL_BY_SLUG_MAP.get(s))
      .filter((t): t is ToolDefinition => Boolean(t && t.slug !== tool.slug));
    if (explicit.length >= limit) {
      return explicit.slice(0, limit);
    }
  }

  const siblings = TOOLS_BY_CATEGORY[tool.category].filter(
    (t) => t.slug !== tool.slug
  );
  const idx = TOOLS_BY_CATEGORY[tool.category].findIndex(
    (t) => t.slug === tool.slug
  );

  // Rotate around the current tool index so internal links distribute evenly across the entire silo
  const rotated = [
    ...siblings.slice(Math.max(0, idx)),
    ...siblings.slice(0, Math.max(0, idx)),
  ];

  return rotated.slice(0, limit);
}

export const CATALOG_STATS = {
  total: ALL_TOOLS.length,
  existing: ALL_TOOLS.filter((t) => t.status === "existing").length,
  newAdditions: ALL_TOOLS.filter((t) => t.status === "new").length,
  categories: TOOL_CATEGORIES.length,
} as const;
