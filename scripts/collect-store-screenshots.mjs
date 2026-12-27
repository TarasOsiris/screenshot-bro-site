// Collect the data behind /app-store-screenshot-gallery and
// /app-store-screenshot-statistics.
//
//   node scripts/collect-store-screenshots.mjs [cacheDir]
//
// Sources: Apple's top-free chart feeds (100 apps for each category, US store)
// and Apple's public lookup API. The script reads small copies of the images from
// Apple's image server to measure them. It does not store the images in the
// repository: app/data holds only names, ids, image paths and measurements.
// It needs ImageMagick (`convert`) and Node 24 (it imports a TypeScript file).
// Run it again to refresh the data, then check a sample of the "connected" results by eye before you commit.
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

import { GRID_H, GRID_W, background, colorName, connectedPairs, hex, luminance } from "../app/lib/tools/picture-measure.ts";

const run = promisify(execFile);
const root = fileURLToPath(new URL("..", import.meta.url));
const date = new Date().toISOString().slice(0, 10);
// A cache for each day, so old charts do not get a new date.
const cache = process.argv[2] ?? join(tmpdir(), `store-screenshots-${date}`);
const COUNTRY = "us";
const CDN = "https://is1-ssl.mzstatic.com/image/thumb/";

const CATEGORIES = [
  ["books", "Books", 6018],
  ["business", "Business", 6000],
  ["developer-tools", "Developer Tools", 6026],
  ["education", "Education", 6017],
  ["entertainment", "Entertainment", 6016],
  ["finance", "Finance", 6015],
  ["food-drink", "Food & Drink", 6023],
  ["games", "Games", 6014],
  ["graphics-design", "Graphics & Design", 6027],
  ["health-fitness", "Health & Fitness", 6013],
  ["lifestyle", "Lifestyle", 6012],
  ["medical", "Medical", 6020],
  ["music", "Music", 6011],
  ["navigation", "Navigation", 6010],
  ["news", "News", 6009],
  ["photo-video", "Photo & Video", 6008],
  ["productivity", "Productivity", 6007],
  ["reference", "Reference", 6006],
  ["shopping", "Shopping", 6024],
  ["social-networking", "Social Networking", 6005],
  ["sports", "Sports", 6004],
  ["travel", "Travel", 6003],
  ["utilities", "Utilities", 6002],
  ["weather", "Weather", 6001],
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function get(url, type, init) {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(url, init);
      if (response.ok) return type === "json" ? await response.json() : Buffer.from(await response.arrayBuffer());
      if (response.status === 404) return null;
      throw new Error(`${response.status} ${url}`);
    } catch (error) {
      if (attempt === 4) throw error;
      await sleep(1500 * 2 ** attempt);
    }
  }
}

async function cachedJson(name, load) {
  const file = join(cache, name);
  if (existsSync(file)) return JSON.parse(readFileSync(file, "utf8"));
  const value = await load();
  writeFileSync(file, JSON.stringify(value));
  return value;
}

async function pool(items, size, worker) {
  const queue = items.entries();
  await Promise.all(
    Array.from({ length: size }, async () => {
      for (const [index, item] of queue) await worker(item, index);
    }),
  );
}

// "https://…/image/thumb/<path>/392x696bb.jpg" → "<path>"
const imagePath = (url) => url.replace(/^https:\/\/[^/]+\/image\/thumb\//, "").replace(/\/[^/]+$/, "");

function pngOrJpegSize(buffer) {
  if (buffer.readUInt32BE(0) === 0x89504e47) return [buffer.readUInt32BE(16), buffer.readUInt32BE(20)];
  for (let i = 2; i + 9 < buffer.length; ) {
    if (buffer[i] !== 0xff) return null;
    const marker = buffer[i + 1];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker))
      return [buffer.readUInt16BE(i + 7), buffer.readUInt16BE(i + 5)];
    i += 2 + buffer.readUInt16BE(i + 2);
  }
  return null;
}

// The full-size picture's header holds its pixel size, so read only the start.
async function originalSize(path) {
  const head = await get(`${CDN}${path}/9999x9999w.png`, "buffer", { headers: { Range: "bytes=0-65535" } });
  return head ? pngOrJpegSize(head) : null;
}

// `id` names the exact set of pictures, so a changed set is measured again.
async function grids(id, paths) {
  const file = join(cache, "grids", `${id}.rgb`);
  const size = GRID_W * GRID_H * 3;
  if (existsSync(file)) {
    const data = readFileSync(file);
    if (data.length === size * paths.length) return paths.map((_, i) => data.subarray(i * size, (i + 1) * size));
  }
  const images = await Promise.all(paths.map((path) => get(`${CDN}${path}/240x480bb.jpg`, "buffer")));
  if (images.some((image) => !image)) return null;
  const files = images.map((image, i) => {
    const name = join(cache, "tmp", `${id}-${i}.jpg`);
    writeFileSync(name, image);
    return name;
  });
  const { stdout } = await run(
    "convert",
    [...files, "-resize", `${GRID_W}x${GRID_H}!`, "-colorspace", "sRGB", "-type", "TrueColor", "-depth", "8", "rgb:-"],
    { encoding: "buffer", maxBuffer: 1 << 26 },
  );
  if (stdout.length !== size * paths.length) return null;
  writeFileSync(file, stdout);
  return paths.map((_, i) => stdout.subarray(i * size, (i + 1) * size));
}

mkdirSync(join(cache, "grids"), { recursive: true });
mkdirSync(join(cache, "tmp"), { recursive: true });

const charts = {};
for (const [slug, , genre] of CATEGORIES) {
  charts[slug] = await cachedJson(`chart-${slug}.json`, async () => {
    const feed = await get(
      `https://itunes.apple.com/${COUNTRY}/rss/topfreeapplications/limit=100/genre=${genre}/json`,
      "json",
    );
    return feed.feed.entry.map((entry) => entry.id.attributes["im:id"]);
  });
}

const ids = [...new Set(Object.values(charts).flat())];
const apps = new Map();
for (let i = 0; i < ids.length; i += 100) {
  const results = await cachedJson(`lookup-${i}.json`, async () => {
    await sleep(3200); // Apple asks for about 20 calls a minute.
    const body = await get(`https://itunes.apple.com/lookup?country=${COUNTRY}&entity=software&id=${ids.slice(i, i + 100).join()}`, "json");
    return body.results;
  });
  for (const app of results) apps.set(String(app.trackId), app);
}
console.log(`${ids.length} apps in the charts, ${apps.size} found by lookup`);

const measured = new Map();
let done = 0;
await pool([...apps.values()], 48, async (app) => {
  const paths = (app.screenshotUrls ?? []).map(imagePath);
  const id = String(app.trackId);
  const entry = {
    id,
    n: app.trackName,
    s: app.artistName,
    u: app.trackViewUrl.replace(/\?.*$/, "").replace("https://apps.apple.com/", ""),
    i: imagePath(app.artworkUrl512),
    p: paths,
    ipad: app.ipadScreenshotUrls?.length ?? 0,
    r: app.userRatingCount ?? 0,
    lang: app.languageCodesISO2A?.length ?? 0,
  };
  if (paths.length) {
    const key = createHash("sha1").update(paths.join()).digest("hex");
    const size = await cachedJson(`grids/${key}.size.json`, () => originalSize(paths[0]));
    const gridList = await grids(key, paths);
    if (size && gridList) {
      const colors = gridList.map(background);
      Object.assign(entry, {
        w: size[0],
        h: size[1],
        bg: hex(colors[0]),
        c: colorName(colors[0]),
        // Rounded down, so a value below 0.5 stays below it.
        l: Math.floor(luminance(colors[0]) * 1000) / 1000,
        // Different background color names over the whole set.
        cs: new Set(colors.map(colorName)).size,
        j: connectedPairs(gridList),
      });
    }
  }
  measured.set(id, entry);
  if (++done % 200 === 0) console.log(`${done}/${apps.size}`);
});

const outDir = join(root, "app/data/store-screenshots");
mkdirSync(outDir, { recursive: true });
for (const [slug, name] of CATEGORIES) {
  const list = charts[slug].map((id, index) => ({ k: index + 1, ...measured.get(id) })).filter((app) => app.w);
  if (list.length < charts[slug].length) console.log(`${name}: ${charts[slug].length - list.length} apps left out, because they have no screenshots or a picture did not load`);
  writeFileSync(join(outDir, `${slug}.json`), `${JSON.stringify({ slug, name, date, apps: list })}\n`);
}
console.log(`Wrote ${CATEGORIES.length} category files to app/data/store-screenshots (${date})`);
