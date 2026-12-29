import Link from "next/link";
import type { ToolDefinition } from "@/types/tool";
import { getToolUrl } from "@/data/tools";

interface ToolCardProps {
  tool: ToolDefinition;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link
      href={getToolUrl(tool)}
      className="group flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs hover:border-blue-500/60 hover:shadow-md transition-all"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {tool.name}
          </h3>
          {tool.status === "new" && (
            <span className="shrink-0 rounded-full bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
              New
            </span>
          )}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {tool.description}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span className="capitalize">
          {tool.processingMode === "client-side"
            ? "100% Browser Private"
            : tool.processingMode === "ai"
              ? "AI Powered"
              : "Fast Online Tool"}
        </span>
        <span className="font-medium text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition-transform">
          Open &rarr;
        </span>
      </div>
    </Link>
  );
}
