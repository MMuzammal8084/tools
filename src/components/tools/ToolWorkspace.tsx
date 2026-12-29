"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { ToolDefinition } from "@/types/tool";
import { ToolPlaceholderWorkspace } from "./shared/ToolPlaceholderWorkspace";

export interface ToolComponentProps {
  tool: ToolDefinition;
}

/**
 * Lazy-loaded tool component registry.
 *
 * Register each implemented tool here using `next/dynamic` so every tool page
 * only loads the JavaScript required for that specific tool — keeping LCP and
 * INP fast for SEO Core Web Vitals.
 *
 * Example:
 * "image-cropper": dynamic(() => import("./image/image-cropper"), {
 *   ssr: false,
 *   loading: () => <WorkspaceSkeleton />,
 * }),
 */
const TOOL_REGISTRY: Record<string, ComponentType<ToolComponentProps>> = {
  // Register implemented tools by slug here:
  // "pdf-merger": dynamic(() => import("./pdf/pdf-merger"), { ssr: false }),
};

// Keep `dynamic` referenced for quick registration of tool components
void dynamic;

export function ToolWorkspace({ tool }: ToolComponentProps) {
  const ImplementedTool = TOOL_REGISTRY[tool.slug];

  if (ImplementedTool) {
    return <ImplementedTool tool={tool} />;
  }

  return <ToolPlaceholderWorkspace tool={tool} />;
}
