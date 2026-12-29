import type { ToolCategory, ToolCategorySlug } from "@/types/tool";

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    slug: "image-tools",
    name: "Image & Photo Tools",
    shortName: "Image & Photo",
    description:
      "32 free browser-based photo editors, retro camera filters, SVG utilities, color extractors, format converters, and AI background removal tools.",
    seoTitle: "Free Online Image & Photo Tools (32 Browser Utilities)",
    metaDescription:
      "Edit, convert, compress, crop, and style images online for free. Includes photo booth, retro film filters, HEIC/WebP converters, SVG generators, and metadata tools.",
    keywords: [
      "online image tools",
      "free photo editor",
      "image converter online",
      "retro camera filter",
      "svg generator",
      "heic to jpg",
    ],
    accentColor: "blue",
    iconName: "image",
  },
  {
    slug: "pdf-tools",
    name: "PDF & Document Tools",
    shortName: "PDF & Documents",
    description:
      "16 privacy-first PDF utilities to edit, merge, split, compress, sign, fill forms, protect, unlock, and convert documents right in your browser.",
    seoTitle: "Free Online PDF & Document Tools (16 Private PDF Utilities)",
    metaDescription:
      "Edit, merge, split, compress, sign, whiteout, and convert PDF files directly in your browser. Fast, free, and privacy-first PDF tools with no daily limits.",
    keywords: [
      "free pdf tools",
      "online pdf editor",
      "merge pdf free",
      "compress pdf",
      "sign pdf online",
      "word to pdf converter",
    ],
    accentColor: "rose",
    iconName: "file-text",
  },
  {
    slug: "social-media-tools",
    name: "Social Media & Viral Tools",
    shortName: "Social Media & Viral",
    description:
      "19 creative social media mockup generators, Instagram post/story/DM builders, fake chat creators, thumbnail downloaders, QR codes, and viral meme tools.",
    seoTitle: "Free Social Media & Viral Generator Tools (19 Creator Tools)",
    metaDescription:
      "Create realistic Instagram posts, stories, DMs, fake tweets, chat mockups, QR codes, fancy bio fonts, and download thumbnails online for free.",
    keywords: [
      "social media generators",
      "instagram post generator",
      "fake tweet generator",
      "fake chat generator",
      "qr code generator",
      "fancy text generator",
    ],
    accentColor: "violet",
    iconName: "share-2",
  },
];

export const CATEGORY_MAP: Record<ToolCategorySlug, ToolCategory> =
  Object.fromEntries(
    TOOL_CATEGORIES.map((cat) => [cat.slug, cat])
  ) as Record<ToolCategorySlug, ToolCategory>;

export function isValidCategorySlug(slug: string): slug is ToolCategorySlug {
  return slug in CATEGORY_MAP;
}
