import type { ToolCopyKey } from "~/config/localization";

export type Tool = {
  slug: string;
  path: string;
  name: string;
  // The <title>, without the site name.
  title: string;
  description: string;
  // Set when one tool page changes after TOOLS_UPDATED.
  updated?: string;
  // One line for cards and lists.
  note: string;
  group: "Make" | "Check" | "Learn";
  // Keys of the translated name and note; the home page shows these tools.
  copy?: { name: ToolCopyKey; note: ToolCopyKey };
};

// The free browser tools. /tools, the home page section, the sitemap, llms.txt,
// the share cards and the "more tools" links all read this list.
export const TOOLS_UPDATED = "2026-12-27";

export const TOOLS: readonly Tool[] = [
  {
    slug: "app-store-screenshot-generator",
    path: "/tools/app-store-screenshot-generator",
    name: "Screenshot generator",
    title: "App Store Screenshot Generator (Free)",
    updated: "2026-12-30",
    description:
      "Free App Store screenshot generator and maker in your browser. Device frames, headlines, exact Apple and Google Play sizes in one ZIP. No account or watermark.",
    note: "Make a full set at the exact store sizes",
    group: "Make",
    copy: { name: "toolGenerator", note: "toolGeneratorNote" },
  },
  {
    slug: "app-store-screenshot-size-checker",
    path: "/tools/app-store-screenshot-size-checker",
    name: "Screenshot size checker",
    title: "App Store Screenshot Size Checker",
    updated: "2026-12-30",
    description:
      "Drop your screenshots to see which App Store and Google Play sizes they match. Fix wrong dimensions and alpha channels, then download the corrected files.",
    note: "Find the store slot for each file and fix wrong sizes",
    group: "Check",
    copy: { name: "toolChecker", note: "toolCheckerNote" },
  },
  {
    slug: "app-store-screenshot-report",
    path: "/tools/app-store-screenshot-report",
    name: "Screenshot report",
    title: "App Store Screenshot Report Tool",
    description:
      "Enter an app name or an App Store link. Compare its screenshots with the top 100 apps in the same category, and see it next to the apps that lead the chart.",
    note: "Compare your live listing with the top 100 apps",
    group: "Check",
    copy: { name: "toolReport", note: "toolReportNote" },
  },
  {
    slug: "app-store-preview",
    path: "/tools/app-store-preview",
    name: "Listing preview",
    title: "App Store and Google Play Preview Tool",
    description:
      "Preview your app icon, name, subtitle and screenshots in App Store and Google Play search results and on the product page, in light and dark mode.",
    note: "See your icon, name and screenshots in both stores",
    group: "Check",
    copy: { name: "toolPreview", note: "toolPreviewNote" },
  },
  {
    slug: "app-icon-generator",
    path: "/tools/app-icon-generator",
    name: "App icon generator",
    title: "App Icon Generator for iOS and Android",
    description:
      "Turn one picture into every iOS, Android and web icon size. Preview the masks, then download an Xcode icon set, Android adaptive icons and favicons. Free.",
    note: "Every iOS and Android size from one picture",
    group: "Make",
    copy: { name: "toolIcons", note: "toolIconsNote" },
  },
  {
    slug: "google-play-feature-graphic-maker",
    path: "/tools/google-play-feature-graphic-maker",
    name: "Feature graphic maker",
    title: "Google Play Feature Graphic Maker",
    description:
      "Make a 1024 × 500 feature graphic for Google Play in your browser. Check it under the video play button, then download a 24-bit PNG with no alpha channel.",
    note: "A 1024 × 500 picture for Google Play",
    group: "Make",
  },
  {
    slug: "app-store-header-maker",
    path: "/tools/app-store-header-maker",
    name: "Product page header maker",
    title: "App Store Header and Search Asset Maker",
    description:
      "Make the new iOS 27 product page header and search results asset at 3840 × 1646, 3840 × 2560 or 5244 × 2950 px. Check the crop, then download an opaque PNG.",
    note: "The iOS 27 header and search results pictures",
    group: "Make",
  },
  {
    slug: "app-store-keyword-field-checker",
    path: "/tools/app-store-keyword-field-checker",
    name: "Keyword field checker",
    title: "App Store Keyword Field Checker and Counter",
    description:
      "Count the 100-character App Store keyword field and find wasted space: duplicates, plurals, spaces, filler words, and words that your app name already has.",
    note: "Find wasted characters in the 100-character field",
    group: "Check",
  },
  {
    slug: "app-store-screenshot-gallery",
    path: "/app-store-screenshot-gallery",
    name: "Screenshot gallery",
    title: "App Store Screenshot Gallery, 24 Categories",
    description:
      "Browse the current App Store screenshots of the top free apps in 24 categories. Filter by background color, number of screenshots and connected designs.",
    note: "Screenshots of the top App Store apps in 24 categories",
    group: "Learn",
    copy: { name: "toolGallery", note: "toolGalleryNote" },
  },
  {
    slug: "app-store-screenshot-statistics",
    path: "/app-store-screenshot-statistics",
    name: "Screenshot statistics",
    title: "App Store Screenshot Statistics",
    description:
      "How many screenshots do top apps use? Which colors lead? Measured data for the top free apps in 24 App Store categories, with charts and a free CSV file.",
    note: "Measured data for the top free apps",
    group: "Learn",
  },
];

export function getTool(slug: string): Tool {
  const tool = TOOLS.find((item) => item.slug === slug);
  if (!tool) throw new Error(`Unknown tool: ${slug}`);
  return tool;
}
