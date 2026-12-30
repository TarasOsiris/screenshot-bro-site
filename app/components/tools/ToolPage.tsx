import type { ReactNode } from "react";
import { Link } from "react-router";

import { BlogCTA } from "~/components/BlogCTA";
import { ContentLayout } from "~/components/ContentLayout";
import { ToolPicture } from "~/components/tools/ToolPicture";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, mergeMeta, socialImageMeta, type MetaMatchLike } from "~/config/meta";
import { SITE_NAME, SITE_URL } from "~/config/site";
import { TOOLS, TOOLS_UPDATED, getTool, type Tool } from "~/config/tools";

export type ToolFaq = { question: string; answer: string };
type ToolSource = { label: string; href: string };

export function pageMeta(
  matches: readonly MetaMatchLike[],
  { path, title, description, image }: { path: string; title: string; description: string; image: string },
) {
  return mergeMeta(matches, [
    { title: `${title} — ${SITE_NAME}` },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: `${SITE_URL}${path}` },
    ...socialImageMeta(image, title),
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ]);
}

export function toolMeta(matches: readonly MetaMatchLike[], slug: string) {
  const tool = getTool(slug);
  return pageMeta(matches, { ...tool, image: slug });
}

export function JsonLd({ data }: { data: unknown }) {
  const json = typeof data === "string" ? data : JSON.stringify(data);
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />;
}

const webApplication = (tool: Tool) => ({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: tool.title,
  url: `${SITE_URL}${tool.path}`,
  description: tool.description,
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  isAccessibleForFree: true,
  dateModified: tool.updated ?? TOOLS_UPDATED,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@id": `${SITE_URL}/#organization` },
});

export function ToolCard({ tool, heading: Heading = "h3" }: { tool: Tool; heading?: "h2" | "h3" }) {
  return (
    <Link to={tool.path} className="feature-card tool-focus flex h-full flex-col rounded-2xl p-3">
      <ToolPicture tool={tool} />
      <Heading className="mt-4 px-2 font-display text-lg font-semibold text-ink">{tool.name}</Heading>
      <p className="mt-1 px-2 pb-2 text-sm leading-relaxed text-ink/60">{tool.note}</p>
    </Link>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lead,
  note,
}: {
  eyebrow: ReactNode;
  title: string;
  lead: ReactNode;
  note?: string;
}) {
  return (
    <header className="mx-auto max-w-3xl text-center">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-light">{eyebrow}</p>
      <h1 className="mt-3 text-balance font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">{title}</h1>
      <p className="mt-5 text-balance text-lg leading-relaxed text-ink/60">{lead}</p>
      {note ? <p className="mt-3 text-sm text-ink/60">{note}</p> : null}
    </header>
  );
}

const toolsEyebrow = (
  <Link to="/tools" className="hover:text-ink">Free tools</Link>
);

const DEFAULT_PRIVACY = "Your files and your text stay in this browser. The site does not upload them.";

export function ToolPage({
  slug,
  title,
  lead,
  privacy = DEFAULT_PRIVACY,
  tool: workspace,
  children,
  faqs = [],
  sources = [],
  related,
  cta,
  extraJsonLd,
}: {
  slug: string;
  title: string;
  lead: ReactNode;
  privacy?: string;
  tool: ReactNode;
  children?: ReactNode;
  faqs?: readonly ToolFaq[];
  sources?: readonly ToolSource[];
  related: readonly string[];
  cta: string;
  extraJsonLd?: unknown;
}) {
  const tool = getTool(slug);
  return (
    <ContentLayout>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Tools", path: "/tools" }, { name: tool.name, path: tool.path }])} />
      <JsonLd data={extraJsonLd ?? webApplication(tool)} />
      {faqs.length ? <JsonLd data={buildFaqJsonLd(faqs)} /> : null}
      <div className="mx-auto max-w-6xl">
        <PageHeader eyebrow={toolsEyebrow} title={title} lead={lead} note={privacy} />
        <div className="mt-10">{workspace}</div>
        <div className="mx-auto max-w-3xl">
          {children ? <div className="prose-policy mt-16">{children}</div> : null}
          {faqs.length ? (
            <section className="mt-14">
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink">Questions and answers</h2>
              <div className="mt-5 space-y-3">
                {faqs.map((faq) => (
                  <details key={faq.question} className="faq-item rounded-2xl">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium text-ink">
                      <span>{faq.question}</span>
                      <span aria-hidden="true" className="text-xl leading-none text-ink/60 transition-transform">+</span>
                    </summary>
                    <p className="px-5 pb-5 text-[0.9375rem] leading-relaxed text-ink/70">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}
          {sources.length ? (
            <section className="mt-10 text-sm text-ink/60">
              <h2 className="font-semibold text-ink/80">Sources</h2>
              <ul className="mt-2 space-y-1.5">
                {sources.map((source) => (
                  <li key={source.href}>
                    <a className="underline decoration-ink/25 underline-offset-4 hover:text-ink" href={source.href} target="_blank" rel="noopener">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <BlogCTA message={cta} />
        </div>
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink">More free tools</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <li key={item}><ToolCard tool={getTool(item)} /></li>
            ))}
          </ul>
          <p className="mt-5 text-sm">
            <Link to="/tools" className="text-accent-light underline underline-offset-4 hover:text-ink">
              See all {TOOLS.length} tools
            </Link>
          </p>
        </section>
      </div>
    </ContentLayout>
  );
}
