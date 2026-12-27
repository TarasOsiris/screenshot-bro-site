import { canvasBlob, createCanvas, opaqueBlob } from "~/lib/tools/images";
import type { ZipFile } from "~/lib/tools/zip";

export type IconDesign = {
  // A picture, or a letter or emoji if there is no picture.
  image: HTMLImageElement | null;
  text: string;
  background: string;
  color: string;
  // Size of the picture as a part of the visible icon, 0 to 1.
  scale: number;
};

export type IconSet = "ios" | "iosAll" | "android" | "play" | "web" | "expo";

// The picture on its background. `visible` is the part of the canvas that a mask
// leaves visible: an Android adaptive layer is 108 dp with 72 dp visible.
export function drawIcon(size: number, design: IconDesign, { background = true, visible = 1 } = {}): HTMLCanvasElement {
  const { canvas, ctx } = createCanvas(size, size);
  if (background) {
    ctx.fillStyle = design.background;
    ctx.fillRect(0, 0, size, size);
  }
  const box = size * visible * design.scale;
  if (design.image) {
    const { naturalWidth: w, naturalHeight: h } = design.image;
    const fit = Math.min(box / w, box / h);
    const [width, height] = [w * fit, h * fit];
    ctx.drawImage(shrink(design.image, width, height), (size - width) / 2, (size - height) / 2, width, height);
  } else if (design.text) {
    ctx.fillStyle = design.color;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    const font = (px: number) => (ctx.font = `700 ${px}px "Familjen Grotesk Variable", system-ui, "Apple Color Emoji", "Noto Color Emoji", sans-serif`);
    font(100);
    const m = ctx.measureText(design.text);
    const width = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    const height = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    const px = (100 * box) / Math.max(width, height, 1);
    font(px);
    // Center the ink, not the line box.
    const k = px / 100;
    ctx.fillText(
      design.text,
      size / 2 + ((m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2) * k,
      size / 2 + ((m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2) * k,
    );
  }
  return canvas;
}

// Halves a large picture step by step. One big step to 20 px loses detail.
function shrink(image: HTMLImageElement, width: number, height: number): CanvasImageSource {
  let source: HTMLImageElement | HTMLCanvasElement = image;
  let [w, h] = [image.naturalWidth, image.naturalHeight];
  // An SVG can have no size of its own in pixels.
  if (!w || !h) return image;
  while (w > width * 2 && h > height * 2) {
    [w, h] = [Math.round(w / 2), Math.round(h / 2)];
    const step = createCanvas(w, h);
    step.ctx.drawImage(source, 0, 0, w, h);
    source = step.canvas;
  }
  return source;
}

function masked(size: number, design: IconDesign, radius: number, margin = 0): HTMLCanvasElement {
  const { canvas, ctx } = createCanvas(size, size);
  const inner = size - margin * 2;
  ctx.beginPath();
  ctx.roundRect(margin, margin, inner, inner, radius * inner);
  ctx.clip();
  ctx.drawImage(drawIcon(Math.round(inner), design), margin, margin, inner, inner);
  return canvas;
}

const png = (canvas: HTMLCanvasElement) => canvasBlob(canvas, "image/png");
const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`;

const IOS_SIZES: [idiom: "iphone" | "ipad" | "ios-marketing", size: number, scales: number[]][] = [
  ["iphone", 20, [2, 3]], ["iphone", 29, [2, 3]], ["iphone", 40, [2, 3]], ["iphone", 60, [2, 3]],
  ["ipad", 20, [1, 2]], ["ipad", 29, [1, 2]], ["ipad", 40, [1, 2]], ["ipad", 76, [1, 2]], ["ipad", 83.5, [2]],
  ["ios-marketing", 1024, [1]],
];
const ANDROID_DENSITIES: [name: string, scale: number][] = [["mdpi", 1], ["hdpi", 1.5], ["xhdpi", 2], ["xxhdpi", 3], ["xxxhdpi", 4]];

const ADAPTIVE_XML = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>
`;

// An ICO file with PNG pictures inside.
async function ico(sizes: number[], design: IconDesign): Promise<Blob> {
  const parts = await Promise.all(sizes.map(async (size) => new Uint8Array(await (await png(drawIcon(size, design))).arrayBuffer())));
  const head = new DataView(new ArrayBuffer(6 + 16 * sizes.length));
  head.setUint16(2, 1, true);
  head.setUint16(4, sizes.length, true);
  let offset = head.byteLength;
  parts.forEach((part, i) => {
    const at = 6 + 16 * i;
    head.setUint8(at, sizes[i]);
    head.setUint8(at + 1, sizes[i]);
    head.setUint16(at + 4, 1, true);
    head.setUint16(at + 6, 32, true);
    head.setUint32(at + 8, part.length, true);
    head.setUint32(at + 12, offset, true);
    offset += part.length;
  });
  return new Blob([head.buffer, ...parts] as BlobPart[], { type: "image/x-icon" });
}

export async function makeIconFiles(design: IconDesign, sets: ReadonlySet<IconSet>): Promise<ZipFile[]> {
  const files: ZipFile[] = [];
  const add = (name: string, data: Blob | string) => files.push({ name, data });
  const guide: string[] = ["Icons from https://screenshotbro.app/tools/app-icon-generator", ""];

  if (sets.has("ios") || sets.has("iosAll")) {
    const dir = "ios/AppIcon.appiconset";
    if (sets.has("iosAll")) {
      const images = [];
      const done = new Set<number>();
      for (const [idiom, size, scales] of IOS_SIZES) {
        for (const scale of scales) {
          const pixels = size * scale;
          const filename = `icon-${pixels}.png`;
          if (!done.has(pixels)) add(`${dir}/${filename}`, await opaqueBlob(drawIcon(pixels, design)));
          done.add(pixels);
          images.push({ filename, idiom, scale: `${scale}x`, size: `${size}x${size}` });
        }
      }
      add(`${dir}/Contents.json`, json({ images, info: { author: "xcode", version: 1 } }));
    } else {
      add(`${dir}/icon-1024.png`, await opaqueBlob(drawIcon(1024, design)));
      add(`${dir}/Contents.json`, json({
        images: [{ filename: "icon-1024.png", idiom: "universal", platform: "ios", size: "1024x1024" }],
        info: { author: "xcode", version: 1 },
      }));
    }
    guide.push("iOS", "Replace the folder AppIcon.appiconset in Assets.xcassets of your Xcode project.", "In a Flutter project the folder is ios/Runner/Assets.xcassets.", "");
  }

  if (sets.has("android")) {
    const res = "android/res";
    for (const [name, scale] of ANDROID_DENSITIES) {
      add(`${res}/mipmap-${name}/ic_launcher.png`, await png(masked(48 * scale, design, 0.2, 2 * scale)));
      add(`${res}/mipmap-${name}/ic_launcher_round.png`, await png(masked(48 * scale, design, 0.5, 2 * scale)));
      add(`${res}/mipmap-${name}/ic_launcher_foreground.png`, await png(drawIcon(108 * scale, design, { background: false, visible: 72 / 108 })));
    }
    add(`${res}/mipmap-anydpi-v26/ic_launcher.xml`, ADAPTIVE_XML);
    add(`${res}/mipmap-anydpi-v26/ic_launcher_round.xml`, ADAPTIVE_XML);
    add(`${res}/values/ic_launcher_background.xml`, `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">${design.background.toUpperCase()}</color>\n</resources>\n`);
    guide.push(
      "Android",
      "Copy the content of android/res into app/src/main/res (in a Flutter project: android/app/src/main/res).",
      "If your project already has a color with the name ic_launcher_background, keep only one of them.",
      "",
    );
  }

  if (sets.has("play")) {
    add("google-play/icon-512.png", await png(drawIcon(512, design)));
    guide.push("Google Play", "Upload google-play/icon-512.png in the main store listing. Google adds the round corners.", "");
  }

  if (sets.has("web")) {
    add("web/favicon.ico", await ico([16, 32, 48], design));
    add("web/apple-touch-icon.png", await opaqueBlob(drawIcon(180, design)));
    add("web/icon-192.png", await png(drawIcon(192, design)));
    add("web/icon-512.png", await png(drawIcon(512, design)));
    // A browser can mask this one to a circle with 80% of the width.
    add("web/icon-maskable-512.png", await png(drawIcon(512, design, { visible: 0.8 })));
    add("web/site.webmanifest", json({
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
        { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
      theme_color: design.background,
      background_color: design.background,
      display: "standalone",
    }));
    guide.push(
      "Web",
      "Put the files in the top folder of your site and add these lines to <head>:",
      '<link rel="icon" href="/favicon.ico" sizes="48x48">',
      '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
      '<link rel="manifest" href="/site.webmanifest">',
      "",
    );
  }

  if (sets.has("expo")) {
    add("expo/icon.png", await opaqueBlob(drawIcon(1024, design)));
    add("expo/adaptive-icon.png", await png(drawIcon(1024, design, { background: false, visible: 72 / 108 })));
    guide.push(
      "Expo",
      "Copy both files into the assets folder and set them in app.json:",
      json({ expo: { icon: "./assets/icon.png", android: { adaptiveIcon: { foregroundImage: "./assets/adaptive-icon.png", backgroundColor: design.background } } } }),
    );
  }

  add("README.txt", `${guide.join("\n").trim()}\n`);
  return files;
}
