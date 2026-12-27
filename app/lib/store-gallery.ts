// Types and helpers for app/data/store-screenshots/*.json, which
// scripts/collect-store-screenshots.mjs writes. The short keys keep the files small.
export type GalleryApp = {
  // Rank in the category's top free chart.
  k: number;
  id: string;
  n: string;
  // Seller.
  s: string;
  // Path of the listing after https://apps.apple.com/
  u: string;
  // Icon and iPhone screenshots: paths on Apple's image server.
  i: string;
  p: string[];
  // Number of iPad screenshots, ratings and app languages.
  ipad: number;
  r: number;
  lang: number;
  // Source size of the first screenshot.
  w: number;
  h: number;
  // Background of the first screenshot: color, color name, luminance (0 to 1).
  bg: string;
  c: ColorName;
  l: number;
  // Different background color names in the set.
  cs: number;
  // Neighbours where the picture continues from one screenshot to the next.
  j: number;
};

export type GalleryCategory = { slug: string; name: string; date: string; apps: GalleryApp[] };

export type CategorySummary = {
  slug: string;
  name: string;
  apps: number;
  median: number;
  mean: number;
  // Number of apps with 1, 2, … 10 screenshots.
  counts: number[];
  colors: Record<ColorName, number>;
  topColor: ColorName;
  // Percent of the apps, 0 to 100.
  all10: number;
  dark: number;
  connected: number;
  landscape: number;
  ipad: number;
  oneLanguage: number;
};

export const COLOR_NAMES = ["white", "black", "blue", "orange", "red", "purple", "green", "teal", "yellow", "pink", "gray"] as const;
export type ColorName = (typeof COLOR_NAMES)[number];

export const COLOR_SWATCHES: Record<ColorName, string> = {
  white: "#ffffff",
  black: "#0c0c0f",
  blue: "#2f6fe0",
  orange: "#f0862a",
  red: "#d93636",
  purple: "#7e4fd1",
  green: "#2f9e55",
  teal: "#22a3a3",
  yellow: "#f2cc3a",
  pink: "#ea7fae",
  gray: "#9a9ca3",
};

const IMAGE_HOST = "https://is1-ssl.mzstatic.com/image/thumb/";
export const appleImage = (path: string, width: number, height: number, format = "webp") =>
  `${IMAGE_HOST}${path}/${width}x${height}bb.${format}`;
export const listingUrl = (app: Pick<GalleryApp, "u">) => `https://apps.apple.com/${app.u}`;

export const galleryPath = (slug: string) => `/app-store-screenshot-gallery/${slug}`;

export const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export const median = (values: readonly number[]) => {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = sorted.length >> 1;
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};

export function summarize(slug: string, name: string, apps: readonly GalleryApp[]): CategorySummary {
  const percent = (test: (app: GalleryApp) => boolean) => (apps.filter(test).length / apps.length) * 100;
  const colors = Object.fromEntries(COLOR_NAMES.map((color) => [color, percent((app) => app.c === color)])) as Record<ColorName, number>;
  return {
    slug,
    name,
    apps: apps.length,
    median: median(apps.map((app) => app.p.length)),
    mean: apps.reduce((sum, app) => sum + app.p.length, 0) / apps.length,
    counts: Array.from({ length: 10 }, (_, i) => apps.filter((app) => app.p.length === i + 1).length),
    colors,
    topColor: COLOR_NAMES.reduce((best, color) => (colors[color] > colors[best] ? color : best)),
    all10: percent((app) => app.p.length === 10),
    dark: percent((app) => app.l < 0.5),
    connected: percent((app) => app.j > 0),
    landscape: percent((app) => app.w > app.h),
    ipad: percent((app) => app.ipad > 0),
    oneLanguage: percent((app) => app.lang === 1),
  };
}
