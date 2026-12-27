declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

import { useEffect, useState } from "react";
import { data } from "react-router";

import type { Route } from "./+types/home";
import { SITE_URL } from "~/config/site";
import { mergeMeta } from "~/config/meta";
import { getLocalizedBlogPosts } from "~/config/blog-localized.server";
import { useHomeCopy } from "~/config/home-copy";
import { getHomeCopy } from "~/config/home-copy.server";
import {
  buildOgLocaleMeta,
  isLocaleCode,
  localizedPath,
  type LocaleCode,
} from "~/config/localization";

type LocaleParams = {
  locale?: string;
};

function getRouteLocale(params?: LocaleParams): LocaleCode {
  const locale = params?.locale;
  return isLocaleCode(locale) ? locale : "en";
}

export async function loader({ params }: { params: LocaleParams }) {
  const locale = params.locale;
  if (locale && !isLocaleCode(locale)) {
    throw data("Not found", { status: 404 });
  }
  const resolved = getRouteLocale(params);
  const { siteTitle, siteDescription, socialImageAlt } = getHomeCopy(resolved);
  return {
    locale: resolved,
    head: { siteTitle, siteDescription, socialImageAlt },
    blogPosts: getLocalizedBlogPosts(resolved).slice(0, 3),
  };
}

export const meta: Route.MetaFunction = ({ matches, params, loaderData }) => {
  const locale = getRouteLocale(params);
  if (!loaderData) return mergeMeta(matches, []);
  const copy = loaderData.head;
  const url = `${SITE_URL}${localizedPath(locale)}`;
  return mergeMeta(matches, [
    { title: copy.siteTitle },
    { name: "description", content: copy.siteDescription },
    ...buildOgLocaleMeta(locale),
    { property: "og:title", content: copy.siteTitle },
    { property: "og:description", content: copy.siteDescription },
    { property: "og:url", content: url },
    { property: "og:image:alt", content: copy.socialImageAlt },
    { name: "twitter:title", content: copy.siteTitle },
    { name: "twitter:description", content: copy.siteDescription },
    { name: "twitter:image:alt", content: copy.socialImageAlt },
  ]);
};

import { SiteNav } from "~/components/home/SiteNav";
import { HeroSection } from "~/components/home/HeroSection";
import { AppShowcaseSection } from "~/components/home/AppShowcaseSection";
import { ShowcasesSection } from "~/components/home/ShowcasesSection";
import { TemplatesSection } from "~/components/home/TemplatesSection";
import { WorkflowSection } from "~/components/home/WorkflowSection";
import { FeaturesSection } from "~/components/home/FeaturesSection";
import { ToolsSection } from "~/components/home/ToolsSection";
import { FaqSection } from "~/components/home/FaqSection";
import { DownloadSection } from "~/components/home/DownloadSection";
import { BlogPreviewSection } from "~/components/home/BlogPreviewSection";
import { SiteFooter } from "~/components/home/SiteFooter";
import { BackToTopButton } from "~/components/home/BackToTopButton";

function useScrollFade(threshold = 100) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > threshold);

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return visible;
}

function useGadsConversion() {
  const [isFromGads, setIsFromGads] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("gclid")) {
      setIsFromGads(true);
    }
  }, []);

  useEffect(() => {
    if (!isFromGads) return;
    function handleClick(e: MouseEvent) {
      // Main CTAs now open /download (App Store and direct side by side), so a
      // click there counts too — it's the same intent the store link used to carry.
      const anchor = (e.target as HTMLElement).closest?.(
        "a[href*='apps.apple.com'], a[href^='/download']",
      );
      if (!anchor) return;
      if (typeof window.gtag === "function") {
        window.gtag("event", "ads_conversion_outbound_click", {
          event_category: "conversion",
          event_label: anchor.getAttribute("href"),
          transport_type: "beacon",
        });
      }
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [isFromGads]);

}

export default function Home({ loaderData }: Route.ComponentProps) {
  const showBackToTop = useScrollFade(600);
  const copy = useHomeCopy();
  useGadsConversion();

  return (
    <div className="storefront min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:px-3 focus:py-2 focus:rounded-md focus:bg-surface-raised"
      >
        {copy.ui.skipToContent}
      </a>

      <SiteNav copy={copy} />

      <main id="main-content">
        <HeroSection copy={copy} />
        <AppShowcaseSection copy={copy} />
        <WorkflowSection copy={copy} />
        <ShowcasesSection copy={copy} />
        <TemplatesSection copy={copy} />
        <FeaturesSection copy={copy} />
        <ToolsSection copy={copy} />
        <BlogPreviewSection copy={copy} posts={loaderData.blogPosts} />
        <FaqSection copy={copy} />
        <DownloadSection copy={copy} />
      </main>

      <SiteFooter copy={copy} />
      <BackToTopButton visible={showBackToTop} label={copy.ui.backToTop} />
    </div>
  );
}
