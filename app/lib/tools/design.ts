import { APPLE_SLOTS, GOOGLE_PHONE_RULES } from "~/config/store-sizes";
import { coverRect, createCanvas, loadImage } from "~/lib/tools/images";
import { asColor, asOption, asText } from "~/lib/tools/share-state";

type Ctx = CanvasRenderingContext2D;

// ---- Fonts ----------------------------------------------------------------
// The @fontsource imports are in StyleControls.tsx, where the visitor selects one.
export const FONTS = [
  { id: "familjen", label: "Familjen Grotesk", family: "Familjen Grotesk Variable", weight: 700, tracking: -0.02 },
  { id: "inter", label: "Inter", family: "Inter Variable", weight: 800, tracking: -0.03 },
  { id: "bricolage", label: "Bricolage Grotesque", family: "Bricolage Grotesque Variable", weight: 800, tracking: -0.025 },
  { id: "fraunces", label: "Fraunces", family: "Fraunces Variable", weight: 600, tracking: -0.015 },
  { id: "nunito", label: "Nunito", family: "Nunito Variable", weight: 900, tracking: -0.015 },
] as const;
export type FontId = (typeof FONTS)[number]["id"];

export const fontById = (id: FontId) => FONTS.find((font) => font.id === id)!;
const fontCss = (id: FontId, weight: number, size: number) =>
  `${weight} ${size}px "${fontById(id).family}", system-ui, -apple-system, "Segoe UI", sans-serif`;

// A canvas draws a fallback font without a warning if the real one is not
// loaded yet. `text` selects the character subsets to load.
export async function loadFont(id: FontId, text: string) {
  const sample = text || "A";
  await Promise.allSettled([
    document.fonts.load(fontCss(id, fontById(id).weight, 40), sample),
    document.fonts.load(fontCss(id, 500, 40), sample),
  ]);
}

// ---- Style ----------------------------------------------------------------
export const DECORS = [
  { id: "none", label: "None" },
  { id: "blobs", label: "Circles" },
  { id: "rings", label: "Rings" },
  { id: "waves", label: "Waves" },
  { id: "dots", label: "Dots" },
] as const;
export type DecorId = (typeof DECORS)[number]["id"];

export type Style = {
  from: string;
  to: string;
  text: string;
  shape: string;
  decor: DecorId;
  font: FontId;
};

export const PRESETS: readonly { id: string; label: string; style: Style }[] = [
  { id: "paper", label: "Paper", style: { from: "#f7f2e8", to: "#efe6d5", text: "#201a14", shape: "#e2d3b8", decor: "rings", font: "fraunces" } },
  { id: "sun", label: "Sun", style: { from: "#ffd84d", to: "#ffcf2e", text: "#211a00", shape: "#ffbf0f", decor: "blobs", font: "bricolage" } },
  { id: "ocean", label: "Ocean", style: { from: "#0a3a5a", to: "#0f6f8f", text: "#ffffff", shape: "#1b8fae", decor: "waves", font: "familjen" } },
  { id: "mint", label: "Mint", style: { from: "#dcf6e8", to: "#b9ebd2", text: "#0c3324", shape: "#97dcbb", decor: "blobs", font: "nunito" } },
  { id: "night", label: "Night", style: { from: "#0c0f14", to: "#1a2230", text: "#ffffff", shape: "#3a4a63", decor: "dots", font: "inter" } },
  { id: "signal", label: "Signal", style: { from: "#ff6a2b", to: "#ff8f4a", text: "#260e02", shape: "#ffab70", decor: "waves", font: "bricolage" } },
  { id: "rose", label: "Rose", style: { from: "#ffe6e3", to: "#ffd0d3", text: "#4b1120", shape: "#ffb4ba", decor: "rings", font: "fraunces" } },
  { id: "forest", label: "Forest", style: { from: "#113322", to: "#1e5a3b", text: "#f6f2dd", shape: "#2f7a52", decor: "waves", font: "familjen" } },
];

export function readStyle(value: unknown, fallback: Style): Style {
  const input = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  return {
    from: asColor(input.from, fallback.from),
    to: asColor(input.to, fallback.to),
    text: asColor(input.text, fallback.text),
    shape: asColor(input.shape, fallback.shape),
    decor: asOption(input.decor, DECORS.map((item) => item.id), fallback.decor),
    font: asOption(input.font, FONTS.map((item) => item.id), fallback.font),
  };
}

// WCAG contrast of the text on the weaker end of the background.
export function textContrast({ text, from, to }: Style): number {
  const luminance = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  return Math.min(contrast(luminance(text), luminance(from)), contrast(luminance(text), luminance(to)));
}

// Paints the background of a whole set: `width` covers all panels, so the
// gradient and the shapes continue from one panel to the next.
export function drawBackground(ctx: Ctx, style: Style, width: number, height: number, panels: number) {
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, style.from);
  gradient.addColorStop(1, style.to);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  const panel = width / panels;
  const unit = Math.min(panel, height);
  ctx.save();
  ctx.fillStyle = style.shape;
  ctx.strokeStyle = style.shape;
  if (style.decor === "blobs") {
    for (let i = 0; i <= panels; i += 1) {
      const radius = unit * (i % 2 ? 0.46 : 0.62);
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(i * panel, height * (i % 2 ? 0.3 : 0.8), radius, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (style.decor === "rings") {
    ctx.lineWidth = unit * 0.05;
    for (let i = 0; i <= panels; i += 1) {
      ctx.globalAlpha = 0.6;
      for (const scale of [0.36, 0.56, 0.76]) {
        ctx.beginPath();
        ctx.arc(i * panel, height * (i % 2 ? 0.22 : 0.74), unit * scale, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  } else if (style.decor === "waves") {
    for (const [level, alpha, phase] of [[0.58, 0.4, 0], [0.72, 0.55, 1.7], [0.86, 0.8, 3.1]]) {
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(0, height);
      const steps = panels * 40;
      for (let i = 0; i <= steps; i += 1) {
        const x = (i / steps) * width;
        ctx.lineTo(x, height * (level + 0.045 * Math.sin((x / panel) * 2.3 + phase)));
      }
      ctx.lineTo(width, height);
      ctx.fill();
    }
  } else if (style.decor === "dots") {
    const gap = unit / 14;
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    for (let y = gap / 2; y < height; y += gap) {
      for (let x = gap / 2; x < width; x += gap) {
        ctx.moveTo(x + gap * 0.07, y);
        ctx.arc(x, y, gap * 0.07, 0, Math.PI * 2);
      }
    }
    ctx.fill();
  }
  ctx.restore();
}

// ---- Text -----------------------------------------------------------------
const NO_SPACES = /[\u0e00-\u0eff\u1000-\u109f\u1780-\u17ff\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]/;
// The first letter decides the direction of a line, as in the browser's dir="auto".
const RTL = /^[^\p{L}]*[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufeff]/u;

// Pieces that a line can break between. Languages without spaces need a
// segmenter; closing punctuation stays with the word before it.
function pieces(text: string): string[] {
  if (!NO_SPACES.test(text) || typeof Intl.Segmenter !== "function") return text.split(/(?<=\s)/);
  const out: string[] = [];
  for (const { segment, isWordLike } of new Intl.Segmenter(undefined, { granularity: "word" }).segment(text)) {
    if (!isWordLike && out.length && !/^[（「『《〈【]$/.test(segment)) out[out.length - 1] += segment;
    else out.push(segment);
  }
  return out;
}

const letters = (text: string) =>
  typeof Intl.Segmenter === "function" ? [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text)].map((item) => item.segment) : [...text];

// `split` also breaks a word that is wider than the line.
function wrap(ctx: Ctx, text: string, maxWidth: number, split = false): string[] {
  const wide = (value: string) => ctx.measureText(value.trimEnd()).width > maxWidth;
  return text.split("\n").flatMap((paragraph) => {
    const lines: string[] = [];
    let line = "";
    for (const piece of pieces(paragraph).flatMap((item) => (split && wide(item) ? letters(item) : [item]))) {
      if (line && wide(line + piece)) {
        lines.push(line.trimEnd());
        line = piece;
      } else line += piece;
    }
    return [...lines, line.trimEnd()];
  });
}

// Lines of about the same length, with the same number of lines.
function balance(ctx: Ctx, text: string, maxWidth: number): string[] {
  const lines = wrap(ctx, text, maxWidth);
  if (lines.some((line) => ctx.measureText(line).width > maxWidth)) return wrap(ctx, text, maxWidth, true);
  if (lines.length < 2) return lines;
  let low = maxWidth / lines.length;
  let high = maxWidth;
  let best = lines;
  for (let i = 0; i < 9; i += 1) {
    const middle = (low + high) / 2;
    const next = wrap(ctx, text, middle);
    if (next.length <= lines.length && next.every((line) => ctx.measureText(line).width <= maxWidth)) {
      best = next;
      high = middle;
    } else low = middle;
  }
  return best;
}

function setFont(ctx: Ctx, font: FontId, kind: "title" | "sub", size: number) {
  const { weight, tracking } = fontById(font);
  ctx.font = fontCss(font, kind === "title" ? weight : 500, size);
  ctx.letterSpacing = `${kind === "title" ? size * tracking : 0}px`;
}

// The largest size, up to `max`, that keeps the text in the given box.
export function fitSize(ctx: Ctx, text: string, font: FontId, kind: "title" | "sub", max: number, maxWidth: number, maxLines: number): number {
  if (!text.trim()) return max;
  let size = max;
  while (size > max * 0.4) {
    setFont(ctx, font, kind, size);
    const lines = wrap(ctx, text, maxWidth);
    if (lines.length <= maxLines && lines.every((line) => ctx.measureText(line).width <= maxWidth)) return size;
    size *= 0.95;
  }
  return size;
}

export type TextBlock = { title: string[]; sub: string[]; titleSize: number; subSize: number; height: number };
const TITLE_LEADING = 1.08;
const SUB_LEADING = 1.35;

export function layoutText(ctx: Ctx, font: FontId, title: string, sub: string, titleSize: number, subSize: number, maxWidth: number): TextBlock {
  setFont(ctx, font, "title", titleSize);
  const titleLines = title.trim() ? balance(ctx, title.trim(), maxWidth) : [];
  setFont(ctx, font, "sub", subSize);
  const subLines = sub.trim() ? balance(ctx, sub.trim(), maxWidth) : [];
  const gap = titleLines.length && subLines.length ? titleSize * 0.32 : 0;
  return {
    title: titleLines,
    sub: subLines,
    titleSize,
    subSize,
    height: titleLines.length * titleSize * TITLE_LEADING + gap + subLines.length * subSize * SUB_LEADING,
  };
}

export function drawText(ctx: Ctx, font: FontId, block: TextBlock, color: string, x: number, y: number, align: "center" | "left") {
  ctx.save();
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  let top = y;
  const lines = (kind: "title" | "sub", list: string[], size: number, leading: number) => {
    setFont(ctx, font, kind, size);
    for (const line of list) {
      ctx.direction = RTL.test(line) ? "rtl" : "ltr";
      ctx.fillText(line, x, top + size * (leading / 2 + 0.35));
      top += size * leading;
    }
  };
  lines("title", block.title, block.titleSize, TITLE_LEADING);
  if (block.title.length && block.sub.length) top += block.titleSize * 0.32;
  ctx.globalAlpha = 0.86;
  lines("sub", block.sub, block.subSize, SUB_LEADING);
  ctx.restore();
}

// ---- Devices --------------------------------------------------------------
export type Device = {
  id: DeviceId;
  label: string;
  // Frame size and the screen inside it, in the units of the frame drawing.
  width: number;
  height: number;
  screen: { x: number; y: number; width: number; height: number; radius: number };
  bodyRadius: number;
  // No file: the frame is drawn in code.
  colors: readonly { id: string; label: string }[];
  sizes: readonly { width: number; height: number; label: string }[];
};
export type DeviceId = "iphone" | "ipad" | "duo" | "duocover" | "android";

// The first size in the slot is the largest one.
function appleSize(id: string, label: string) {
  const [width, height] = APPLE_SLOTS.find((slot) => slot.id === id)!.sizes[0];
  return { width, height, label };
}

export const DEVICES: readonly Device[] = [
  {
    id: "iphone",
    label: "iPhone",
    width: 1470,
    height: 3000,
    screen: { x: 75, y: 66, width: 1320, height: 2868, radius: 170 },
    bodyRadius: 225,
    colors: [{ id: "black", label: "Black" }, { id: "silver", label: "Silver" }, { id: "burgundy", label: "Burgundy" }, { id: "glacier", label: "Glacier" }],
    sizes: [appleSize("iphone-69", "6.9-inch"), appleSize("iphone-65", "6.5-inch"), appleSize("iphone-63", "6.3-inch")],
  },
  {
    id: "ipad",
    label: "iPad",
    width: 2300,
    height: 3000,
    screen: { x: 118, y: 124, width: 2064, height: 2752, radius: 54 },
    bodyRadius: 150,
    colors: [{ id: "silver", label: "Silver" }, { id: "spacegray", label: "Space Gray" }],
    sizes: [appleSize("ipad-13", "13-inch"), appleSize("ipad-11", "11-inch")],
  },
  {
    id: "duo",
    label: "iPhone Duo, open",
    width: 2247,
    height: 3093,
    screen: { x: 120, y: 120, width: 2007, height: 2853, radius: 145 },
    bodyRadius: 225,
    colors: [{ id: "nightsky", label: "Night Sky" }, { id: "starwhite", label: "Star White" }],
    sizes: [appleSize("iphone-duo-inner", "Inner display")],
  },
  {
    id: "duocover",
    label: "iPhone Duo, closed",
    width: 1574,
    height: 2194,
    screen: { x: 88, y: 80, width: 1398, height: 2034, radius: 14 },
    bodyRadius: 60,
    colors: [{ id: "nightsky", label: "Night Sky" }, { id: "starwhite", label: "Star White" }],
    sizes: [appleSize("iphone-duo-outer", "Outer display")],
  },
  {
    id: "android",
    label: "Android phone",
    width: 1160,
    height: 2420,
    screen: { x: 40, y: 40, width: 1080, height: 2340, radius: 105 },
    bodyRadius: 140,
    colors: [{ id: "black", label: "Black" }, { id: "white", label: "White" }],
    sizes: [
      { width: 1080, height: 1920, label: "Google Play 9:16" },
      { width: 1440, height: 2560, label: "Google Play 9:16, large" },
    ],
  },
];

export const deviceById = (id: DeviceId) => DEVICES.find((device) => device.id === id)!;

const frameCache = new Map<string, Promise<HTMLImageElement>>();
export function loadFrame(device: DeviceId, color: string): Promise<HTMLImageElement> | null {
  if (device === "android") return null;
  const src = `/tool-frames/${device}-${color}.webp`;
  let frame = frameCache.get(src);
  if (!frame) {
    frame = loadImage(src);
    // A failed download must not stay in the cache.
    frame.catch(() => frameCache.delete(src));
    frameCache.set(src, frame);
  }
  return frame;
}

// A neutral app screen, for a panel that has no screenshot yet.
function drawSampleScreen(ctx: Ctx, width: number, height: number, style: Style, index: number) {
  const u = width / 100;
  const box = (x: number, y: number, w: number, h: number, r: number, color: string, alpha = 1) => {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x * u, y * u, w * u, h * u, r * u);
    ctx.fill();
  };
  const ink = "#1b1f27";
  ctx.fillStyle = "#fbfbfc";
  ctx.fillRect(0, 0, width, height);
  box(8, 20, 44, 6, 3, ink, 0.85);
  box(8, 29, 30, 3.4, 1.7, ink, 0.25);
  box(80, 19.5, 12, 12, 6, style.shape, 0.9);
  const rows = Math.ceil((height / u - 44) / 27);
  if (index % 3 === 0) {
    box(8, 41, 84, 48, 7, style.to);
    for (let i = 0; i < 7; i += 1) box(15 + i * 10.4, 82 - [14, 22, 18, 30, 25, 34, 28][i], 6, [14, 22, 18, 30, 25, 34, 28][i], 2, style.text, 0.72);
    for (let i = 0; i < rows; i += 1) row(97 + i * 21);
  } else if (index % 3 === 1) {
    for (let i = 0; i < rows + 1; i += 1) row(42 + i * 21);
  } else {
    for (let i = 0; i < rows * 2; i += 1) {
      const x = i % 2 ? 51.5 : 8;
      const y = 42 + Math.floor(i / 2) * 50;
      box(x, y, 40.5, 32, 6, i % 3 ? style.shape : style.to);
      box(x, y + 35, 28, 3.6, 1.8, ink, 0.6);
      box(x, y + 41, 18, 2.8, 1.4, ink, 0.22);
    }
  }
  ctx.globalAlpha = 1;

  function row(y: number) {
    box(8, y, 84, 17, 5, ink, 0.045);
    box(12, y + 3.5, 10, 10, 3.4, style.shape);
    box(26, y + 4.4, 34, 3.4, 1.7, ink, 0.7);
    box(26, y + 9.8, 22, 2.8, 1.4, ink, 0.22);
    box(80, y + 5.5, 6, 6, 3, style.to);
  }
}

export type Shot = HTMLImageElement | null;

export type DeviceDrawing = {
  device: Device;
  color: string;
  frame: HTMLImageElement | null;
  shot: Shot;
  style: Style;
  index: number;
  // Center of the device, its width and its rotation.
  cx: number;
  cy: number;
  width: number;
  angle?: number;
  // Without a frame: only the screenshot, with rounded corners.
  bare?: boolean;
};

export function drawDevice(ctx: Ctx, { device, color, frame, shot, style, index, cx, cy, width, angle = 0, bare = false }: DeviceDrawing) {
  const { screen } = device;
  const scale = width / (bare ? screen.width : device.width);
  const originX = bare ? screen.x : 0;
  const originY = bare ? screen.y : 0;
  const outerWidth = bare ? screen.width : device.width;
  const outerHeight = bare ? screen.height : device.height;
  const radius = bare ? Math.max(screen.radius * 0.6, 60) : device.bodyRadius;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((angle * Math.PI) / 180);
  ctx.scale(scale, scale);
  ctx.translate(-originX - outerWidth / 2, -originY - outerHeight / 2);

  // The canvas does not scale shadows, so these values are in output pixels.
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.30)";
  ctx.shadowBlur = width * 0.11;
  ctx.shadowOffsetY = width * 0.045;
  const inset = bare ? 0 : 14;
  ctx.fillStyle = !bare && device.id === "android" && color === "white" ? "#e9eaee" : "#15161a";
  ctx.beginPath();
  ctx.roundRect(originX + inset, originY + inset, outerWidth - inset * 2, outerHeight - inset * 2, radius);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(screen.x, screen.y, screen.width, screen.height, bare ? radius : screen.radius);
  ctx.clip();
  ctx.translate(screen.x, screen.y);
  if (shot) {
    // White first: a store does not accept transparent parts.
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, screen.width, screen.height);
    const fit = coverRect(shot.naturalWidth, shot.naturalHeight, screen.width, screen.height, 0);
    ctx.drawImage(shot, fit.x, fit.y, fit.width, fit.height);
  } else drawSampleScreen(ctx, screen.width, screen.height, style, index);
  ctx.restore();

  if (!bare) {
    if (frame) ctx.drawImage(frame, 0, 0, device.width, device.height);
    else if (device.id === "android") {
      ctx.strokeStyle = color === "white" ? "#b9bcc4" : "#3b3d45";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.roundRect(inset, inset, device.width - inset * 2, device.height - inset * 2, radius);
      ctx.stroke();
      ctx.fillStyle = "#0a0a0c";
      ctx.beginPath();
      ctx.arc(device.width / 2, screen.y + 62, 27, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

// ---- Screenshot set --------------------------------------------------------
export const LAYOUTS = [
  { id: "top", label: "Text on top" },
  { id: "full", label: "Whole device" },
  { id: "bottom", label: "Text at the bottom" },
  { id: "tilt", label: "Tilted" },
  { id: "across", label: "Across two screens" },
  { id: "plain", label: "No frame" },
  { id: "text", label: "Only text" },
] as const;
export type LayoutId = (typeof LAYOUTS)[number]["id"];

export type Slide = { layout: LayoutId; title: string; sub: string };
export type SetDesign = {
  device: DeviceId;
  color: string;
  align: "center" | "left";
  style: Style;
  slides: Slide[];
};
export const MAX_SLIDES = 10;
// The number of phone screenshots that the store of the device accepts.
export const storeLimits = (device: DeviceId) =>
  device === "android"
    ? { store: "Google Play", min: GOOGLE_PHONE_RULES.minCount, max: GOOGLE_PHONE_RULES.maxCount }
    : { store: "The App Store", min: 1, max: MAX_SLIDES };
export const TITLE_MAX = 90;
export const SUB_MAX = 140;

export function readSetDesign(input: Record<string, unknown>, fallback: SetDesign): SetDesign {
  const device = asOption(input.device, DEVICES.map((item) => item.id), fallback.device);
  const colors = deviceById(device).colors.map((item) => item.id);
  const slides = Array.isArray(input.slides) ? input.slides : [];
  const read = slides.slice(0, MAX_SLIDES).flatMap((value): Slide[] => {
    if (!value || typeof value !== "object") return [];
    const slide = value as Record<string, unknown>;
    return [{
      layout: asOption(slide.layout, LAYOUTS.map((item) => item.id), "top"),
      title: asText(slide.title, "", TITLE_MAX),
      sub: asText(slide.sub, "", SUB_MAX),
    }];
  });
  return {
    device,
    color: asOption(input.color, colors, colors[0]),
    align: asOption(input.align, ["center", "left"], fallback.align),
    style: readStyle(input.style, fallback.style),
    slides: read.length ? read : fallback.slides,
  };
}

// For each slide: the layout to draw. A slide after "across" shows the second
// half of that device, and "across" needs a slide after it.
export function resolveLayouts(slides: readonly Slide[]): (LayoutId | "second")[] {
  const out: (LayoutId | "second")[] = [];
  slides.forEach((slide, i) => {
    if (out[i - 1] === "across") out.push("second");
    else out.push(slide.layout === "across" && i === slides.length - 1 ? "tilt" : slide.layout);
  });
  return out;
}

export type SetAssets = { frame: HTMLImageElement | null; shots: readonly Shot[] };

// Draws the panels `from` to `to` (not included) on a canvas at `width` pixels
// per panel. One panel gives a store file; all panels give the preview strip.
export function renderSet(design: SetDesign, assets: SetAssets, width: number, height: number, from = 0, to = design.slides.length, gap = 0): HTMLCanvasElement {
  const count = to - from;
  const { canvas, ctx } = createCanvas(width * count + gap * (count - 1), height);
  const plan = planFor(ctx, design, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, height);
  for (let i = from; i < to; i += 1) {
    ctx.save();
    ctx.translate((i - from) * (width + gap), 0);
    ctx.beginPath();
    ctx.rect(0, 0, width, height);
    ctx.clip();
    drawPanel(ctx, design, assets, plan, width, height, i);
    ctx.restore();
  }
  return canvas;
}

type Plan = { layouts: (LayoutId | "second")[]; blocks: TextBlock[]; topHeight: number; bottomHeight: number; unit: number; margin: number };

// The panels of one set are drawn one by one, so keep the last plan of a design.
const plans = new WeakMap<SetDesign, { key: string; plan: Plan }>();
function planFor(ctx: Ctx, design: SetDesign, width: number, height: number): Plan {
  const key = `${width}x${height}`;
  const last = plans.get(design);
  if (last?.key === key) return last.plan;
  const plan = planSet(ctx, design, width, height);
  plans.set(design, { key, plan });
  return plan;
}

// All panels share one headline size and one device position, so a set looks
// like one design.
function planSet(ctx: Ctx, design: SetDesign, width: number, height: number): Plan {
  const layouts = resolveLayouts(design.slides);
  const unit = Math.min(width, height * 0.56);
  const margin = width * 0.075;
  const maxWidth = width - margin * 2;
  const { font } = design.style;
  const framed = design.slides.filter((_, i) => layouts[i] !== "text");
  const titleSize = Math.min(...framed.map((slide) => fitSize(ctx, slide.title, font, "title", unit * 0.108, maxWidth, 3)), unit * 0.108);
  const subSize = Math.min(...framed.map((slide) => fitSize(ctx, slide.sub, font, "sub", unit * 0.047, maxWidth, 3)), unit * 0.047);
  const blocks = design.slides.map((slide, i) => {
    if (layouts[i] !== "text") return layoutText(ctx, font, slide.title, slide.sub, titleSize, subSize, maxWidth);
    const big = fitSize(ctx, slide.title, font, "title", unit * 0.17, maxWidth, 7);
    return layoutText(ctx, font, slide.title, slide.sub, big, Math.max(subSize, unit * 0.055), maxWidth);
  });
  const tallest = (test: (layout: LayoutId | "second") => boolean) =>
    Math.max(0, ...blocks.filter((_, i) => test(layouts[i])).map((block) => block.height));
  return {
    layouts,
    blocks,
    topHeight: tallest((layout) => layout !== "bottom" && layout !== "text"),
    bottomHeight: tallest((layout) => layout === "bottom"),
    unit,
    margin,
  };
}

function drawPanel(ctx: Ctx, design: SetDesign, assets: SetAssets, plan: Plan, width: number, height: number, index: number) {
  const total = design.slides.length;
  ctx.save();
  ctx.translate(-index * width, 0);
  drawBackground(ctx, design.style, width * total, height, total);
  ctx.restore();

  const device = deviceById(design.device);
  const ratio = device.height / device.width;
  const layout = plan.layouts[index];
  const edge = height * 0.055;
  const space = plan.unit * 0.085;
  const topEnd = edge + plan.topHeight + (plan.topHeight ? space : 0);
  const base = { device, color: design.color, frame: assets.frame, style: design.style };
  const own = { ...base, shot: assets.shots[index] ?? null, index };
  // Wide enough to look large, and small enough to show most of the screen.
  const wide = Math.min(width * 0.84, (height * 0.95) / ratio);

  if (layout === "top" || layout === "plain") {
    const bare = layout === "plain";
    const shape = bare ? device.screen.height / device.screen.width : ratio;
    drawDevice(ctx, { ...own, bare, cx: width / 2, cy: topEnd + (wide * shape) / 2, width: wide });
  } else if (layout === "full") {
    const fit = Math.min(width * 0.86, (height - topEnd - edge) / ratio);
    drawDevice(ctx, { ...own, cx: width / 2, cy: topEnd + (height - topEnd - edge) / 2, width: fit });
  } else if (layout === "bottom") {
    const bottom = height - edge - plan.bottomHeight - (plan.bottomHeight ? space : 0);
    drawDevice(ctx, { ...own, cx: width / 2, cy: bottom - (wide * ratio) / 2, width: wide });
  } else if (layout === "tilt") {
    drawDevice(ctx, { ...own, cx: width * 0.56, cy: topEnd + wide * ratio * 0.56, width: wide * 1.04, angle: -9 });
  } else if (layout === "across" || layout === "second") {
    const first = layout === "across" ? index : index - 1;
    drawDevice(ctx, {
      ...base,
      shot: assets.shots[first] ?? null,
      index: first,
      cx: (first + 1 - index) * width,
      cy: topEnd + wide * ratio * 0.6,
      width: wide * 1.14,
      angle: 12,
    });
  }

  const block = plan.blocks[index];
  const x = design.align === "center" ? width / 2 : plan.margin;
  const y =
    layout === "text" ? (height - block.height) / 2 : layout === "bottom" ? height - edge - block.height : edge;
  drawText(ctx, design.style.font, block, design.style.text, x, y, design.align);
}
