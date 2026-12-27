import { drawBackground, drawDevice, drawText, fitSize, layoutText, readStyle, deviceById, DEVICES, PRESETS, type DeviceId, type Shot, type Style } from "~/lib/tools/design";
import { createCanvas } from "~/lib/tools/images";
import { asOption, asText } from "~/lib/tools/share-state";

type Rect = readonly [x: number, y: number, width: number, height: number];

export type BannerFormat = {
  id: string;
  label: string;
  width: number;
  height: number;
  // The area for the important parts, in pixels of the full size.
  safe: Rect;
  // Radius around the center that the store covers with a play button.
  play?: number;
  file: string;
};

// The safe areas of Apple are in its creative assets specifications. Google
// gives no numbers for its cutoff zones: that area here is our own margin.
export const PLAY_FORMATS: readonly BannerFormat[] = [
  { id: "feature", label: "Feature graphic", width: 1024, height: 500, safe: [112, 62, 800, 376], play: 44, file: "feature-graphic-1024x500" },
];
export const APPLE_FORMATS: readonly BannerFormat[] = [
  { id: "header", label: "Header, 21:9", width: 3840, height: 1646, safe: [1097, 493, 1646, 661], file: "product-page-header-3840x1646" },
  { id: "search", label: "Search results, 3:2", width: 3840, height: 2560, safe: [836, 765, 2168, 1030], file: "search-results-3840x2560" },
  { id: "universal", label: "Universal, 16:9", width: 5244, height: 2950, safe: [1921, 660, 1402, 962], file: "universal-asset-5244x2950" },
];

export const BANNER_LAYOUTS = [
  { id: "text", label: "Only text" },
  { id: "one", label: "Text and one screen" },
  { id: "two", label: "Text and two screens" },
  { id: "sides", label: "Screens at the sides" },
] as const;
export type BannerLayout = (typeof BANNER_LAYOUTS)[number]["id"];

export type BannerDesign = {
  layout: BannerLayout;
  title: string;
  sub: string;
  device: DeviceId;
  color: string;
  bare: boolean;
  style: Style;
};
export const BANNER_TITLE_MAX = 60;
export const BANNER_SUB_MAX = 90;

export function readBanner(input: Record<string, unknown>, fallback: BannerDesign): BannerDesign {
  const device = asOption(input.device, DEVICES.map((item) => item.id), fallback.device);
  const colors = deviceById(device).colors.map((item) => item.id);
  return {
    layout: asOption(input.layout, BANNER_LAYOUTS.map((item) => item.id), fallback.layout),
    title: asText(input.title, fallback.title, BANNER_TITLE_MAX),
    sub: asText(input.sub, fallback.sub, BANNER_SUB_MAX),
    device,
    color: asOption(input.color, colors, colors[0]),
    bare: typeof input.bare === "boolean" ? input.bare : fallback.bare,
    style: readStyle(input.style, fallback.style),
  };
}

export const SAMPLE_BANNER: BannerDesign = {
  layout: "one",
  title: "One short idea",
  sub: "What people can do with it",
  device: "iphone",
  color: "black",
  bare: false,
  style: PRESETS[2].style,
};

export type BannerAssets = { icon: HTMLImageElement | null; frame: HTMLImageElement | null; shots: readonly Shot[] };

export function renderBanner(design: BannerDesign, assets: BannerAssets, format: BannerFormat, width = format.width): HTMLCanvasElement {
  const k = width / format.width;
  const height = Math.round(format.height * k);
  const { canvas, ctx } = createCanvas(width, height);
  const [x, y, w, h] = format.safe.map((value) => value * k);
  const { style, layout } = design;
  drawBackground(ctx, style, width, height, Math.max(2, Math.round((width / height) * 1.4)));

  const device = deviceById(design.device);
  const outer = design.bare ? device.screen : device;
  const ratio = outer.height / outer.width;
  const put = (i: number, cx: number, cy: number, tall: number, angle = 0) =>
    drawDevice(ctx, { device, color: design.color, frame: assets.frame, bare: design.bare, style, shot: assets.shots[i] ?? null, index: i, cx, cy, width: tall / ratio, angle });

  const split = layout === "one" || layout === "two";
  let textWidth = w;
  if (layout === "one") {
    // Taller than the safe area: the lower part of the phone is background.
    const tall = Math.min(h * 1.5, w * 0.34 * ratio);
    put(0, x + w - tall / ratio / 2, y + tall / 2, tall);
    textWidth = w - tall / ratio - w * 0.05;
  } else if (layout === "two") {
    const tall = Math.min(h * 1.3, w * 0.25 * ratio);
    const wide = tall / ratio;
    put(1, x + w - wide * 0.55, y + tall / 2 + h * 0.12, tall, 7);
    put(0, x + w - wide * 1.45, y + tall / 2, tall, -5);
    textWidth = w - wide * 2.1 - w * 0.04;
  } else if (layout === "sides") {
    const tall = height * 0.86;
    put(0, x * 0.52, height * 0.56, tall, -10);
    put(1, width - (width - x - w) * 0.52, height * 0.56, tall, 10);
  }

  if (split && format.play) textWidth = Math.min(textWidth, width / 2 - format.play * k - x);

  const iconSize = assets.icon ? h * 0.26 : 0;
  const iconGap = assets.icon ? h * 0.07 : 0;
  let titleSize = fitSize(ctx, design.title, style.font, "title", h * (split ? 0.21 : 0.26), textWidth, 3);
  let block;
  do {
    block = layoutText(ctx, style.font, design.title, design.sub, titleSize, fitSize(ctx, design.sub, style.font, "sub", titleSize * 0.46, textWidth, 2), textWidth);
    titleSize *= 0.94;
  } while (block.height + iconSize + iconGap > h && titleSize > h * 0.03);

  const top = y + (h - block.height - iconSize - iconGap) / 2;
  if (assets.icon) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(split ? x : x + (w - iconSize) / 2, top, iconSize, iconSize, iconSize * 0.225);
    ctx.clip();
    // A logo that is not square keeps its shape.
    const { naturalWidth, naturalHeight } = assets.icon;
    const fit = iconSize / Math.max(naturalWidth, naturalHeight);
    ctx.drawImage(
      assets.icon,
      split ? x : x + (w - naturalWidth * fit) / 2,
      top + (iconSize - naturalHeight * fit) / 2,
      naturalWidth * fit,
      naturalHeight * fit,
    );
    ctx.restore();
  }
  drawText(ctx, style.font, block, style.text, split ? x : x + w / 2, top + iconSize + iconGap, split ? "left" : "center");
  return canvas;
}

// Words that the store rules name. A match is a hint, not a verdict.
export function forbiddenWords(store: "apple" | "google", text: string): string[] {
  const rules =
    store === "google"
      ? /#\s?1\b|\b(best|top|new|free|discount|sale|million downloads)\b/gi
      : /[$€£¥]\s?\d[\d.,]*|\d[\d.,]*\s?[$€£¥]|\b\d+\s?% off\b|\bdiscount\b|©|https?:\/\/\S+|\bwww\.\S+|\b[\w-]+\.(com|app|io|net|org)\b|\b(android|google play|editor.s choice|app of the (day|year)|game of the (day|year)|apple design award)\b/gi;
  return [...new Set(text.match(rules) ?? [])];
}
