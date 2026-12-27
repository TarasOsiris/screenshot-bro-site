import { useEffect } from "react";

import { DIRECT_DOWNLOAD_URL, WEB_DEMO_URL } from "~/config/site";

// GA4 events for the demo, download page, store links and checkout. One delegated
// listener covers every page, so a new button anywhere is tracked without
// wiring. Consent Mode (lib/consent.ts) decides what Google may store; this
// only describes the click.
//
//   download_page_click — opens the download options
//   web_demo_click — opens the browser editor
//   download_click   — the direct-download DMG, or the Windows beta installer (channel "windows")
//   app_store_click  — an App Store listing, but not the links in [data-other-app] (the gallery and the report)
//   buy_click        — /buy, the web checkout for the direct version
//   tool_download    — a file from one of the free tools (trackToolDownload)
//
// Each carries `placement`: the nearest [data-placement] attribute, else the
// enclosing section's id (or nav/footer), plus `page_path`. The Google Ads
// conversion in routes/home.tsx is separate and unchanged.
type TrackedLink = { event: string; channel?: string };

function classify(anchor: HTMLAnchorElement): TrackedLink | null {
  const href = anchor.getAttribute("href") ?? "";
  if (href === "/download" || href.startsWith("/download?")) return { event: "download_page_click" };
  if (href === WEB_DEMO_URL) return { event: "web_demo_click" };
  if (href.startsWith(DIRECT_DOWNLOAD_URL)) return { event: "download_click", channel: "direct" };
  if (/^https:\/\/downloads\.screenshotbro\.app\/ScreenshotBro-[^/]*\.exe$/.test(href))
    return { event: "download_click", channel: "windows" };
  if (href.startsWith("https://apps.apple.com/") && !anchor.closest("[data-other-app]")) return { event: "app_store_click", channel: "app_store" };
  if (href === "/buy" || href.startsWith("/buy?")) return { event: "buy_click", channel: "direct" };
  return null;
}

function placementOf(anchor: HTMLElement): string {
  const tagged = anchor.closest<HTMLElement>("[data-placement]");
  if (tagged?.dataset.placement) return tagged.dataset.placement;
  const region = anchor.closest<HTMLElement>("section[id], nav, footer, aside, main");
  if (!region) return "page";
  return region.id || region.tagName.toLowerCase();
}

export function useOutboundClickTracking() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const anchor = (event.target as HTMLElement | null)?.closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const tracked = classify(anchor);
      if (!tracked || typeof window.gtag !== "function") return;
      window.gtag("event", tracked.event, {
        placement: placementOf(anchor),
        page_path: window.location.pathname,
        link_url: anchor.href,
        channel: tracked.channel,
        transport_type: "beacon",
      });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}

// Only the page is sent: no file name and no content.
export function trackToolDownload() {
  window.gtag?.("event", "tool_download", { page_path: window.location.pathname });
}
