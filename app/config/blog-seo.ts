import type { MetaDescriptor } from "react-router";
import { BLOG_POSTS, type BlogPost } from "~/config/blog";
import { mergeMeta, ogImageFor, socialImageMeta, type MetaMatchLike } from "~/config/meta";
import {
  NINEVA_STUDIOS_NAME,
  NINEVA_STUDIOS_URL,
  SITE_NAME,
  SITE_URL,
  TWITTER_HANDLE,
} from "~/config/site";
import { buildOgLocaleMeta, localizedPath, type LocaleCode } from "~/config/localization";

export const AUTHOR_NAME = "Taras Leskiv";
export const AUTHOR_URL = "https://x.com/soycastic";

// Articles name the studio as publisher — the same node as root.tsx's
// Organization — with the raster logo that article rich results expect.
// The author stays the person who wrote the piece.
export const PUBLISHER_ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: NINEVA_STUDIOS_NAME,
  url: NINEVA_STUDIOS_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/web-app-manifest-512x512.png`,
    width: 512,
    height: 512,
  },
};

function getPost(slug: string, locale: LocaleCode = "en"): BlogPost {
  // Post bodies are English-only, so their metadata is too.
  const post = BLOG_POSTS.find((entry) => entry.slug === slug);
  if (!post) {
    throw new Error(`Unknown blog post slug: ${slug} for locale: ${locale}`);
  }
  return post;
}

export function buildBlogPostMeta(
  slug: string,
  matches: readonly MetaMatchLike[],
  locale: LocaleCode = "en",
): MetaDescriptor[] {
  const post = getPost(slug, locale);
  const fullTitle = `${post.title} — ${SITE_NAME}`;
  const title = fullTitle.length <= 60 ? fullTitle : post.title;
  const url = `${SITE_URL}${localizedPath(locale, `/blog/${post.slug}`)}`;
  const meta: MetaDescriptor[] = [
    { title },
    { name: "description", content: post.description },
    ...buildOgLocaleMeta(locale),
    { property: "og:type", content: "article" },
    { property: "og:title", content: post.title },
    { property: "og:description", content: post.description },
    { property: "og:url", content: url },
    ...socialImageMeta(`blog-${post.slug}`, post.title),
    { property: "article:published_time", content: post.date },
    { property: "article:modified_time", content: post.dateModified ?? post.date },
    { property: "article:author", content: AUTHOR_NAME },
    { property: "article:section", content: post.category },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: TWITTER_HANDLE },
    { name: "twitter:creator", content: TWITTER_HANDLE },
    { name: "twitter:title", content: post.title },
    { name: "twitter:description", content: post.description },
  ];

  if (post.keywords?.length) {
    meta.push(
      ...post.keywords.map((keyword) => ({
        property: "article:tag",
        content: keyword,
      })),
    );
  }

  return mergeMeta(matches, meta);
}

export type BlogFaqItem = {
  question: string;
  answer: string;
};

// Answer engines and rich results read FAQPage; the rendered <h3>/<p> pairs in
// BlogArticleShell are invisible to them without it.
export function buildFaqJsonLd(faqs: readonly BlogFaqItem[]): string {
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

export function buildBlogPostLinks(slug: string) {
  // Canonical links are handled dynamically by the root Layout (root.tsx)
  // to support different locales. We return an empty array here to avoid duplicates.
  return [];
}

export function buildBlogPostingJsonLd(slug: string, locale: LocaleCode = "en"): string {
  const post = getPost(slug, locale);
  const url = `${SITE_URL}${localizedPath(locale, `/blog/${post.slug}`)}`;
  const blogUrl = `${SITE_URL}${localizedPath(locale, "/blog")}`;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        url,
        datePublished: post.date,
        dateModified: post.dateModified ?? post.date,
        articleSection: post.category,
        keywords: post.keywords?.join(", "),
        inLanguage: locale,
        image: {
          "@type": "ImageObject",
          url: ogImageFor(`blog-${post.slug}`),
          width: 1200,
          height: 630,
        },
        author: {
          "@type": "Person",
          name: AUTHOR_NAME,
          url: AUTHOR_URL,
        },
        publisher: PUBLISHER_ORGANIZATION,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": url,
        },
        isPartOf: {
          "@type": "Blog",
          "@id": `${blogUrl}#blog`,
          name: `${SITE_NAME} Blog`,
          url: blogUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_NAME,
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: blogUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: url,
          },
        ],
      },
    ],
  });
}
