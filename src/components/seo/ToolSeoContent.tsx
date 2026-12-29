import type { ToolCategory, ToolDefinition } from "@/types/tool";
import {
  getDefaultToolFaqs,
  getDefaultToolHowToSteps,
} from "@/lib/seo/json-ld";
import { ToolCard } from "@/components/tools/shared/ToolCard";

interface ToolSeoContentProps {
  tool: ToolDefinition;
  category: ToolCategory;
  relatedTools: ToolDefinition[];
}

/**
 * Semantic, crawlable SEO content rendered below the interactive tool workspace.
 * Mirrors the HowTo and FAQPage JSON-LD structured data for Google Rich Results compliance.
 */
export function ToolSeoContent({
  tool,
  category,
  relatedTools,
}: ToolSeoContentProps) {
  const steps = getDefaultToolHowToSteps(tool);
  const faqs = getDefaultToolFaqs(tool, category);

  return (
    <article className="mt-14 space-y-12">
      {/* How to use */}
      <section aria-labelledby="how-to-heading">
        <h2
          id="how-to-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
        >
          How to Use {tool.name}
        </h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.name}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-950 text-xs font-bold text-blue-700 dark:text-blue-300">
                {index + 1}
              </span>
              <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">
                {step.name}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Why use / Key Benefits */}
      <section
        aria-labelledby="about-tool-heading"
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8"
      >
        <h2
          id="about-tool-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
        >
          About {tool.name}
        </h2>
        <p className="mt-3 text-slate-600 dark:text-slate-400 leading-relaxed">
          {tool.description} Part of our {category.name} collection, this tool
          is engineered for instant page load speed, mobile responsiveness, and
          zero-friction exports.
        </p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-slate-50 dark:bg-slate-950 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Pricing
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
              100% Free — No Watermarks
            </dd>
          </div>
          <div className="rounded-lg bg-slate-50 dark:bg-slate-950 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Privacy
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
              {tool.processingMode === "client-side"
                ? "Runs Locally in Browser"
                : tool.processingMode === "ai"
                  ? "Privacy-First AI Processing"
                  : "Secure Auto-Deleted Processing"}
            </dd>
          </div>
          <div className="rounded-lg bg-slate-50 dark:bg-slate-950 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Compatibility
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
              Desktop, iOS &amp; Android Browsers
            </dd>
          </div>
        </dl>
      </section>

      {/* FAQs */}
      <section aria-labelledby="faq-heading">
        <h2
          id="faq-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
        >
          Frequently Asked Questions
        </h2>
        <div className="mt-5 divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          {faqs.map((faq) => (
            <details key={faq.question} className="group p-5" open>
              <summary className="flex cursor-pointer list-none items-center justify-between text-base font-semibold text-slate-900 dark:text-white">
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="ml-4 text-slate-400 group-open:rotate-180 transition-transform"
                >
                  &#9662;
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Related Tools Internal Linking */}
      {relatedTools.length > 0 && (
        <section aria-labelledby="related-tools-heading">
          <h2
            id="related-tools-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Related {category.name}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((related) => (
              <ToolCard key={related.slug} tool={related} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
