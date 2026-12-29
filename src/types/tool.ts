export type ToolCategorySlug =
  | "image-tools"
  | "pdf-tools"
  | "social-media-tools";

export type ToolStatus = "existing" | "new";

export type ProcessingMode = "client-side" | "hybrid" | "ai";

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolHowToStep {
  name: string;
  text: string;
}

export interface ToolCategory {
  slug: ToolCategorySlug;
  name: string;
  shortName: string;
  description: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  accentColor: string;
  iconName: "image" | "file-text" | "share-2";
}

export interface ToolDefinition {
  /** Catalog number from the Master Catalog (1-67) */
  catalogNumber: number;
  /** URL-friendly canonical slug, e.g. "pdf-merger" */
  slug: string;
  /** Display name, e.g. "PDF Merger" */
  name: string;
  /** Parent category slug for topical SEO silos */
  category: ToolCategorySlug;
  /** Whether the tool is an original or new high-traffic addition */
  status: ToolStatus;
  /** Short description shown on cards and listings */
  description: string;
  /** SEO <title> (without site suffix, handled by template) */
  seoTitle: string;
  /** Meta description (140-160 chars target) */
  metaDescription: string;
  /** Primary & long-tail SEO keywords */
  keywords: string[];
  /** Processing model badge for trust/privacy signals */
  processingMode: ProcessingMode;
  /** Key feature bullets rendered in the SEO content section */
  features?: string[];
  /** Step-by-step instructions for HowTo JSON-LD & on-page guide */
  howToSteps?: ToolHowToStep[];
  /** FAQs for FAQPage JSON-LD & on-page accordion */
  faqs?: ToolFaq[];
  /** Optional explicit related tool slugs for internal linking */
  relatedSlugs?: string[];
}
