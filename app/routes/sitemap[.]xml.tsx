import { SITE_URL } from "~/config/site";
import { BLOG_POSTS } from "~/config/blog";
import {
  COMPARISON_PAGES,
  LATEST_COMPARISON_VERIFIED,
  comparisonPath,
} from "~/config/comparisons";
import { DEFAULT_LOCALE, LOCALES, localizedPath } from "~/config/localization";
import { TOOLS, TOOLS_UPDATED } from "~/config/tools";
import { galleryPath } from "~/lib/store-gallery";
import { CATEGORY_SLUGS } from "~/lib/store-gallery.server";
import { GUIDE_UPDATED } from "~/config/tutorial-guide";
import { CHANGELOG } from "~/routes/changelog";
import { EFFECTIVE_DATE as TERMS_EFFECTIVE_DATE } from "~/routes/terms";
import { EFFECTIVE_DATE as PRIVACY_EFFECTIVE_DATE } from "~/routes/privacy";

type SitemapEntry = {
  loc: string;
  changefreq: string;
  priority: string;
  lastmod: string;
  alternates?: { hrefLang: string; href: string }[];
};

const MONTHS: Record<string, string> = {
  january: "01", february: "02", march: "03", april: "04",
  may: "05", june: "06", july: "07", august: "08",
  september: "09", october: "10", november: "11", december: "12",
};

// Parse "May 13, 2026" → "2026-05-13". Returns today's date if parsing fails.
function parseLongDate(input: string): string {
  const match = input.trim().match(/^([A-Za-z]+)\s+(\d{1,2}),\s+(\d{4})$/);
  if (!match) return new Date().toISOString().split("T")[0];
  const month = MONTHS[match[1].toLowerCase()];
  if (!month) return new Date().toISOString().split("T")[0];
  return `${match[3]}-${month}-${match[2].padStart(2, "0")}`;
}

function localeAlternates(path: string) {
  return [
    ...LOCALES.map((locale) => ({
      hrefLang: locale.htmlLang,
      href: `${SITE_URL}${localizedPath(locale.code, path)}`,
    })),
    { hrefLang: "x-default", href: `${SITE_URL}${path}` },
  ];
}

function buildSitemap(): string {
  const latestBlogDate = BLOG_POSTS.reduce((latest, post) => {
    const stamp = post.dateModified ?? post.date;
    return stamp > latest ? stamp : latest;
  }, BLOG_POSTS[0]?.date ?? new Date().toISOString().split("T")[0]);
  const latestChangelogDate = CHANGELOG[0]
    ? parseLongDate(CHANGELOG[0].date)
    : new Date().toISOString().split("T")[0];
  const termsDate = parseLongDate(TERMS_EFFECTIVE_DATE);
  const privacyDate = parseLongDate(PRIVACY_EFFECTIVE_DATE);
  const homeLastmod = latestBlogDate > latestChangelogDate ? latestBlogDate : latestChangelogDate;
  const docsPaths = [
    { path: "/docs/help", priority: "0.7" },
    { path: "/docs/project-schema", priority: "0.5" },
  ];
  // English only: the docs pages are not translated, so their locale-prefixed
  // URLs canonicalize back here (see root.tsx) and must not be submitted.
  const docsEntries: SitemapEntry[] = docsPaths.map(
    ({ path, priority }): SitemapEntry => ({
      loc: path,
      changefreq: "monthly",
      priority,
      lastmod: latestChangelogDate,
    }),
  );

  const staticEntries: SitemapEntry[] = [
    {
      loc: "/",
      changefreq: "weekly",
      priority: "1.0",
      lastmod: homeLastmod,
      alternates: localeAlternates("/"),
    },
    ...LOCALES.filter((locale) => locale.code !== DEFAULT_LOCALE).map(
      (locale): SitemapEntry => ({
        loc: localizedPath(locale.code),
        changefreq: "weekly",
        priority: "0.9",
        lastmod: homeLastmod,
        alternates: localeAlternates("/"),
      }),
    ),
    {
      loc: "/blog",
      changefreq: "weekly",
      priority: "0.8",
      lastmod: latestBlogDate,
      alternates: localeAlternates("/blog"),
    },
    ...LOCALES.filter((locale) => locale.code !== DEFAULT_LOCALE).map(
      (locale): SitemapEntry => ({
        loc: localizedPath(locale.code, "/blog"),
        changefreq: "weekly",
        priority: "0.8",
        lastmod: latestBlogDate,
        alternates: localeAlternates("/blog"),
      }),
    ),
    // English only. /{locale}/changelog, /terms and /privacy are real routes,
    // but they render the English body with a translated <title>, so root.tsx
    // canonicalizes them back here. Submitting a URL that canonicals elsewhere
    // is what Ahrefs reports as "Non-canonical page in sitemap".
    { loc: "/changelog", changefreq: "monthly", priority: "0.6", lastmod: latestChangelogDate },
    { loc: "/privacy", changefreq: "yearly", priority: "0.3", lastmod: privacyDate },
    { loc: "/terms", changefreq: "yearly", priority: "0.3", lastmod: termsDate },
    { loc: "/download", changefreq: "monthly", priority: "0.6", lastmod: homeLastmod },
    // English only, like /download: no :locale routes exist for these.
    { loc: "/features", changefreq: "monthly", priority: "0.8", lastmod: homeLastmod },
    { loc: "/templates", changefreq: "monthly", priority: "0.8", lastmod: homeLastmod },
    { loc: "/pricing", changefreq: "monthly", priority: "0.7", lastmod: homeLastmod },
    { loc: "/tools", changefreq: "monthly", priority: "0.8", lastmod: TOOLS_UPDATED },
    ...TOOLS.map((tool): SitemapEntry => ({ loc: tool.path, changefreq: "monthly", priority: "0.8", lastmod: tool.updated ?? TOOLS_UPDATED })),
    ...CATEGORY_SLUGS.map((slug): SitemapEntry => ({ loc: galleryPath(slug), changefreq: "monthly", priority: "0.6", lastmod: TOOLS_UPDATED })),
    { loc: "/press", changefreq: "yearly", priority: "0.4", lastmod: homeLastmod },
    { loc: "/support", changefreq: "yearly", priority: "0.4", lastmod: homeLastmod, alternates: localeAlternates("/support") },
    ...LOCALES.filter((l) => l.code !== DEFAULT_LOCALE).map((l): SitemapEntry => ({
      loc: localizedPath(l.code, "/support"),
      changefreq: "yearly",
      priority: "0.4",
      lastmod: homeLastmod,
      alternates: localeAlternates("/support"),
    })),
    { loc: "/tutorials", changefreq: "weekly", priority: "0.6", lastmod: homeLastmod, alternates: localeAlternates("/tutorials") },
    ...LOCALES.filter((l) => l.code !== DEFAULT_LOCALE).map((l): SitemapEntry => ({
      loc: localizedPath(l.code, "/tutorials"),
      changefreq: "weekly",
      priority: "0.6",
      lastmod: homeLastmod,
      alternates: localeAlternates("/tutorials"),
    })),
    // English only: the walkthrough itself is written once in English, even
    // though the /tutorials index that links to it is translated.
    {
      loc: "/tutorials/how-to-use-screenshot-bro",
      changefreq: "monthly",
      priority: "0.7",
      lastmod: GUIDE_UPDATED,
    },
    ...docsEntries,
    // English only, like the docs pages: /{locale}/friends 301s back here.
    { loc: "/friends", changefreq: "monthly", priority: "0.4", lastmod: homeLastmod },
    // English only: the comparison copy is English on every locale prefix.
    { loc: "/vs", changefreq: "monthly", priority: "0.7", lastmod: LATEST_COMPARISON_VERIFIED },
    ...COMPARISON_PAGES.map(
      (page): SitemapEntry => ({
        loc: comparisonPath(page.slug),
        changefreq: "monthly",
        priority: "0.7",
        lastmod: page.lastVerified,
      }),
    ),
  ];

  // English only: post bodies are not translated, and /{locale}/blog/<slug>
  // 301s to the English URL (see config/localized-routes.ts).
  const blogEntries: SitemapEntry[] = BLOG_POSTS.map((post) => ({
    loc: `/blog/${post.slug}`,
    changefreq: "monthly",
    priority: "0.7",
    lastmod: post.dateModified ?? post.date,
  }));

  const urls = [...staticEntries, ...blogEntries]
    .map((entry) => {
      const altXml = entry.alternates
        ?.map(
          (alt) =>
            `    <xhtml:link rel="alternate" hreflang="${alt.hrefLang}" href="${alt.href}"/>`,
        )
        .join("\n");
      return `  <url>
    <loc>${SITE_URL}${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>${altXml ? `\n${altXml}` : ""}
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;
}

export function loader() {
  const sitemap = buildSitemap();

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
