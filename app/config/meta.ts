import type { MetaDescriptor } from "react-router";
import { SITE_NAME, SITE_URL } from "~/config/site";
import { OG_IMAGES } from "~/config/og-images";

// A new post can go live before the next run of npm run og.
export function ogImageFor(name: string): string {
  return SITE_URL + (OG_IMAGES[name] ?? OG_IMAGES.home);
}

export function socialImageMeta(name: string, alt: string): MetaDescriptor[] {
  const image = ogImageFor(name);
  return [
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: alt },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: alt },
  ];
}

export type MetaMatchLike = {
  meta?: readonly MetaDescriptor[];
} | undefined;

export function buildBreadcrumbJsonLd(
  trail: { name: string; path: string }[],
): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: SITE_NAME,
        item: SITE_URL,
      },
      ...trail.map((entry, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: entry.name,
        item: `${SITE_URL}${entry.path}`,
      })),
    ],
  });
}

function metaKey(m: MetaDescriptor): string | null {
  if ("title" in m) return "title";
  if ("name" in m && typeof m.name === "string") return `name:${m.name}`;
  if ("property" in m && typeof m.property === "string") {
    return `property:${m.property}`;
  }
  return null;
}

export function mergeMeta(
  matches: readonly MetaMatchLike[],
  overrides: MetaDescriptor[],
): MetaDescriptor[] {
  const overrideKeys = new Set(
    overrides.map(metaKey).filter((k): k is string => k !== null),
  );
  const parentMeta = matches
    .flatMap((match) => match?.meta ?? [])
    .filter((m) => {
      const key = metaKey(m);
      return key === null || !overrideKeys.has(key);
    });
  return [...parentMeta, ...overrides];
}

// Answer engines and rich results read FAQPage; the rendered <h3>/<p> pairs in
// BlogArticleShell are invisible to them without it.
export function buildFaqJsonLd(faqs: readonly { question: string; answer: string }[]): string {
  return JSON.stringify({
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
  });
}
