import { SITE_CONFIG } from "./site-config";
import { absoluteUrl } from "./metadata";
import type {
  ToolCategory,
  ToolDefinition,
  ToolFaq,
  ToolHowToStep,
} from "@/types/tool";

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_CONFIG.url}/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    email: SITE_CONFIG.contactEmail,
  };
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function getCategoryCollectionSchema(
  category: ToolCategory,
  tools: ToolDefinition[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.name,
    description: category.metaDescription,
    url: absoluteUrl(`/${category.slug}`),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: tools.length,
      itemListElement: tools.map((tool, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: tool.name,
        description: tool.description,
        url: absoluteUrl(`/${category.slug}/${tool.slug}`),
      })),
    },
  };
}

export function getDefaultToolHowToSteps(tool: ToolDefinition): ToolHowToStep[] {
  if (tool.howToSteps && tool.howToSteps.length > 0) {
    return tool.howToSteps;
  }
  return [
    {
      name: `Open ${tool.name}`,
      text: `Launch the free online ${tool.name} directly in your browser — no downloads or account sign-up required.`,
    },
    {
      name: "Upload or configure your input",
      text: `Add your file, photo, or custom settings to the ${tool.name} workspace and preview changes live.`,
    },
    {
      name: "Export and download",
      text: "Click download to save your finished result instantly in high quality.",
    },
  ];
}

export function getDefaultToolFaqs(
  tool: ToolDefinition,
  category: ToolCategory
): ToolFaq[] {
  if (tool.faqs && tool.faqs.length > 0) {
    return tool.faqs;
  }

  const privacyAnswer =
    tool.processingMode === "client-side"
      ? `Yes. ${tool.name} runs locally in your web browser so your files never leave your device.`
      : tool.processingMode === "ai"
        ? `${tool.name} is designed with privacy in mind and does not permanently store your uploads.`
        : `${tool.name} processes files securely and automatically removes temporary data after processing.`;

  return [
    {
      question: `Is ${tool.name} free to use?`,
      answer: `Yes, ${tool.name} is 100% free to use online with no watermarks, no registration, and no software installation required.`,
    },
    {
      question: `Are my files private when using ${tool.name}?`,
      answer: privacyAnswer,
    },
    {
      question: `What devices support ${tool.name}?`,
      answer: `${tool.name} works on desktop, tablet, and mobile browsers including Chrome, Safari, Edge, and Firefox as part of our ${category.name} suite.`,
    },
  ];
}

export function getToolStructuredData(
  tool: ToolDefinition,
  category: ToolCategory
) {
  const url = absoluteUrl(`/${category.slug}/${tool.slug}`);
  const steps = getDefaultToolHowToSteps(tool);
  const faqs = getDefaultToolFaqs(tool, category);

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    url,
    description: tool.metaDescription,
    applicationCategory:
      category.slug === "image-tools"
        ? "MultimediaApplication"
        : category.slug === "pdf-tools"
          ? "BusinessApplication"
          : "SocialNetworkingApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript. Works in modern browsers.",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to use ${tool.name}`,
    description: tool.description,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return [webAppSchema, howToSchema, faqSchema];
}
