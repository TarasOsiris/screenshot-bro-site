import { trackToolDownload } from "~/lib/analytics";
import { encodePng24 } from "~/lib/tools/png";

export type ImageInfo = {
  format: "PNG" | "JPEG" | "WebP" | "HEIC" | "GIF" | "unknown";
  // The file has an alpha channel, even if every pixel is opaque.
  alpha: boolean;
  // 8 bits for each color and no palette. Google Play asks for this PNG type.
  rgb8: boolean;
};

// The position of each PNG chunk up to the pixel data. Large metadata can come
// first, so this reads only the 8 bytes at the start of each chunk.
async function hasTransparencyChunk(file: Blob): Promise<boolean> {
  for (let at = 8; at + 8 <= file.size; ) {
    const head = new DataView(await file.slice(at, at + 8).arrayBuffer());
    const type = String.fromCharCode(head.getUint8(4), head.getUint8(5), head.getUint8(6), head.getUint8(7));
    if (type === "tRNS") return true;
    if (type === "IDAT") return false;
    at += 12 + head.getUint32(0);
  }
  return false;
}

// Reads the format and the alpha channel from the first bytes of the file. The
// browser's own decoder does not tell if an opaque picture has a channel.
export async function readImageInfo(file: Blob): Promise<ImageInfo> {
  const bytes = new Uint8Array(await file.slice(0, 32).arrayBuffer());
  const text = (from: number, to: number) => String.fromCharCode(...bytes.subarray(from, to));
  if (bytes[0] === 0x89 && text(1, 4) === "PNG") {
    const colorType = bytes[25];
    const alpha = colorType === 4 || colorType === 6 || (await hasTransparencyChunk(file));
    return { format: "PNG", alpha, rgb8: bytes[24] === 8 && (colorType === 2 || colorType === 6) };
  }
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return { format: "JPEG", alpha: false, rgb8: true };
  if (text(0, 4) === "RIFF" && text(8, 12) === "WEBP") {
    const kind = text(12, 16);
    const alpha = kind === "VP8X" ? (bytes[20] & 0x10) !== 0 : kind === "VP8L" ? (bytes[24] & 0x10) !== 0 : false;
    return { format: "WebP", alpha, rgb8: true };
  }
  if (text(4, 8) === "ftyp" && /^(heic|heix|mif1|hevc)/.test(text(8, 12))) return { format: "HEIC", alpha: false, rgb8: true };
  if (text(0, 3) === "GIF") return { format: "GIF", alpha: false, rgb8: false };
  return { format: "unknown", alpha: false, rgb8: false };
}

export function loadImage(src: string, crossOrigin?: "anonymous"): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    if (crossOrigin) image.crossOrigin = crossOrigin;
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("The browser cannot read this picture."));
    image.src = src;
  });
}

export type LoadedImage = { id: string; name: string; url: string; image: HTMLImageElement; file: File };

let nextImageId = 0;

export async function loadFile(file: File): Promise<LoadedImage> {
  const url = URL.createObjectURL(file);
  try {
    return { id: `image-${++nextImageId}`, name: file.name, url, image: await loadImage(url), file };
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
}

// Loads what the browser can read, and names the files that it cannot.
export async function loadFiles(files: Iterable<File>): Promise<{ loaded: LoadedImage[]; problem: string | null }> {
  const list = Array.from(files);
  const results = await Promise.allSettled(list.map(loadFile));
  const failed = list.filter((_, i) => results[i].status === "rejected").map((file) => file.name);
  return {
    loaded: results.flatMap((result) => (result.status === "fulfilled" ? [result.value] : [])),
    problem: failed.length ? `The browser cannot read ${failed.join(", ")}. Use PNG, JPEG or WebP files.` : null,
  };
}

export function coverRect(imageWidth: number, imageHeight: number, width: number, height: number, focusY = 0.5) {
  const scale = Math.max(width / imageWidth, height / imageHeight);
  const w = imageWidth * scale;
  const h = imageHeight * scale;
  return { x: (width - w) / 2, y: (height - h) * focusY, width: w, height: h };
}

export function createCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("The browser did not give a drawing surface. Close other tabs and try again.");
  ctx.imageSmoothingQuality = "high";
  return { canvas, ctx };
}

export const canvasBlob = (canvas: HTMLCanvasElement, type: string, quality?: number) =>
  new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("The browser could not make the file."))), type, quality),
  );

// A store-ready file: opaque, at the exact size of the canvas. The canvas is
// empty after this, so a long export does not keep each picture in memory.
export async function opaqueBlob(canvas: HTMLCanvasElement, format: "png" | "jpeg" = "png"): Promise<Blob> {
  let blob: Blob | Promise<Blob>;
  if (format === "jpeg") blob = await canvasBlob(canvas, "image/jpeg", 0.93);
  else blob = encodePng24(canvas.getContext("2d")!.getImageData(0, 0, canvas.width, canvas.height));
  canvas.width = 0;
  return blob;
}

export function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  trackToolDownload();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export const fileSlug = (text: string, fallback: string) =>
  text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || fallback;
