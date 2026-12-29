"use client";

import type { ToolDefinition } from "@/types/tool";

interface ToolPlaceholderWorkspaceProps {
  tool: ToolDefinition;
}

export function ToolPlaceholderWorkspace({
  tool,
}: ToolPlaceholderWorkspaceProps) {
  const folderSegment =
    tool.category === "image-tools"
      ? "image"
      : tool.category === "pdf-tools"
        ? "pdf"
        : "social";

  return (
    <div className="rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 sm:p-12 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-bold text-lg">
        #{tool.catalogNumber}
      </div>
      <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
        {tool.name} Workspace
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
        {tool.description}
      </p>
      <div className="mt-6 inline-flex flex-col items-center gap-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-5 py-3 text-xs text-slate-600 dark:text-slate-400">
        <span className="font-semibold text-slate-800 dark:text-slate-200">
          Ready for Tool Component Implementation
        </span>
        <code className="font-mono text-blue-600 dark:text-blue-400">
          src/components/tools/{folderSegment}/{tool.slug}.tsx
        </code>
      </div>
    </div>
  );
}
