// Render the default social card, landing pages, blog and comparison cards.
// Run npm run og after you change the artwork, templates or page titles.
// Commit the generated assets and their versioned URLs. Production has no browser.
// Pass a prefix to select a subset, for example npm run og -- blog-foo vs-.
// CHROME_PATH overrides the browser binary. Set CHROME_NO_SANDBOX=1 if necessary.
import { createHash } from "node:crypto";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

// Let Node load the site's TypeScript config directly: map the `~/` alias to
// app/ and give modules an empty `import.meta.env` (Vite fills it at build).
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("~/")) {
      return next(pathToFileURL(join(root, "app", `${specifier.slice(2)}.ts`)).href, context);
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    const result = next(url, context);
    if (url.startsWith(pathToFileURL(join(root, "app")).href) && result.source) {
      const source = String(result.source).replaceAll("import.meta.env", "({})");
      return { ...result, source };
    }
    return result;
  },
});

const { BLOG_POSTS } = await import("../app/config/blog.ts");
const { TOOLS } = await import("../app/config/tools.ts");
const { COMPARISON_PAGES } = await import("../app/config/comparisons.ts");

const chrome =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const outDir = join(root, "public", "og");
const prefixes = process.argv.slice(2);

const dataUri = (file, type) =>
  `data:${type};base64,${readFileSync(join(root, "public", file)).toString("base64")}`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const icon = dataUri("web-app-manifest-512x512.png", "image/png");
const { getBlogCover } = await import("../app/config/blog-images.ts");
const { STARTER_TEMPLATES, templatePreview } = await import("../app/config/templates.ts");
const font = join(root, "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2");

const projects = ["captions-bro-1", "menagerie-1", "checklist-routines-1"];
const showcase = (names) => names.map((name) => `/showcase/${name}.webp`);
const templateShots = (id) => {
  const template = STARTER_TEMPLATES.find((item) => item.id === id);
  return templatePreview(template).shotUrls.slice(0, 3);
};

const pages = [
  { name: "home", title: "App screenshot", accent: "maker", detail: "App Store & Google Play", shots: showcase(projects) },
  { name: "features", title: "From app screens to store screenshots", label: "Features", shots: showcase(["menagerie-2", "menagerie-1", "menagerie-4"]) },
  { name: "templates", title: `${STARTER_TEMPLATES.length} screenshot templates`, label: "Template gallery", shots: [templateShots("sports")[0], templateShots("aurora")[0], templateShots("candy-pop")[0]] },
  { name: "download", title: "Get Screenshot Bro", label: "Free download", detail: "Save locally. No account required.", shots: showcase(["captions-bro-2", "captions-bro-1", "captions-bro-3"]) },
  { name: "pricing", title: "Free or Pro?", label: "Plans and pricing", detail: "No watermark on either plan.", shots: showcase(["checklist-routines-2", "checklist-routines-1", "checklist-routines-3"]) },
  { name: "blog", title: "Better screenshots for your app", label: "Blog", shots: templateShots("volt") },
  { name: "tutorials", title: "How to make app screenshots", label: "Tutorials", shots: templateShots("aurora") },
  { name: "vs", title: "Compare screenshot tools", label: "Comparisons", shots: templateShots("arctic-glass") },
  { name: "press", title: "Screenshot Bro press kit", label: "Media resources", shots: showcase(["tennis-tracker-1", "menagerie-1", "captions-bro-1"]) },
  { name: "tools", title: "Free tools for your store listing", label: "Free tools", detail: "In your browser. No account.", shots: templateShots("citrus-pop") },
  ...TOOLS.map((tool, index) => ({
    name: tool.slug,
    title: tool.name,
    label: "Free tool",
    detail: tool.note,
    shots: templateShots(["paper", "clean", "volt", "aurora", "candy-pop", "sports", "arctic-glass", "indigo"][index % 8]),
  })),
  ...BLOG_POSTS.map((post) => ({
    name: `blog-${post.slug}`,
    title: post.title,
    label: post.category,
    detail: post.readTime,
    shots: getBlogCover(post.slug, post.category).shots,
  })),
  ...COMPARISON_PAGES.map((page, index) => ({
    name: `vs-${page.slug}`,
    title: page.heading,
    label: "Comparison",
    detail: "App Store & Google Play",
    shots: templateShots(["clean", "aurora", "paper", "citrus-pop", "indigo"][index % 5]),
  })),
];

function renderCard({ title, accent, label, detail, shots }) {
  const images = shots.map((url) => dataUri(url.split("?")[0], "image/webp"));
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<style>
  @font-face { font-family: Inter; font-weight: 100 900; src: url("${pathToFileURL(font)}") format("woff2"); }
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; font-family: Inter, sans-serif;
    color: #101524; background: radial-gradient(ellipse 74% 92% at 97% 50%, #a9d1ff, #e2eeff 60%, white 100%); }
  body::before { content: ""; position: absolute; inset: 0;
    background: radial-gradient(#145df138 1.1px, transparent 1.3px) center / 21px 21px;
    mask-image: linear-gradient(80deg, transparent 25%, black 80%); }
  header, footer { position: absolute; left: 64px; display: flex; align-items: center; }
  header { top: 53px; gap: 13px; font-size: 31px; font-weight: 730; letter-spacing: -.055em; }
  header img { width: 54px; height: 54px; border-radius: 13px; }
  footer { bottom: 52px; color: #49566e; font-weight: 550; font-size: 22px; letter-spacing: -.025em; }
  main { position: absolute; top: 132px; bottom: 100px; left: 64px; width: 524px;
    display: flex; flex-direction: column; justify-content: center; }
  small { font-size: 21px; color: #105ff1; letter-spacing: .08em; text-transform: uppercase; font-weight: 720; margin-bottom: 16px; }
  h1 { font-size: 66px; font-weight: 760; letter-spacing: -.058em; line-height: 1.055; text-wrap: balance; }
  p { margin-top: 23px; font-size: 26px; color: #455370; font-weight: 520; letter-spacing: -.03em; }
  h1:has(span) + p { margin-top: 40px; }
  span { display: inline-block; position: relative; margin-top: 10px; padding: 0 10px 5px;
    transform: rotate(-3deg); color: #1066f5; background: #ecf4ff; border: 3px solid; }
  i { position: absolute; width: 13px; height: 13px; background: white; border: 3px solid; }
  i:nth-child(odd) { left: -8px; } i:nth-child(even) { right: -8px; }
  i:nth-child(-n+2) { top: -8px; } i:nth-child(n+3) { bottom: -8px; }
  svg { position: absolute; right: -38px; bottom: -44px; }
  aside { position: absolute; top: 0; left: 622px; width: 578px; height: 630px; }
  aside img { position: absolute; width: 188px; top: 53%; translate: 0 -50%; border-radius: 21px;
    box-shadow: 0 24px 43px -14px #16356466, 0 0 0 2px #ffffffd0; }
  aside img:first-child { left: 34px; transform: rotate(-11deg); }
  aside img:nth-child(2) { right: 68px; transform: rotate(11deg); }
  aside img:last-child { width: 227px; left: 158px; top: 50%; box-shadow: 0 22px 50px #0e234d52, 0 0 0 3px white; }
</style></head><body>
<header><img src="${icon}">Screenshot Bro</header>
<main>${label ? `<small>${esc(label)}</small>` : ""}
<h1>${esc(title)}${accent ? `<br><span>${esc(accent)}<i></i><i></i><i></i><i></i>
<svg width="49" height="57" viewBox="0 0 33 38"><path d="M2 2L31 21L18 23L12 35Z" fill="currentColor" stroke="white" stroke-width="2" stroke-linejoin="round"/></svg></span>` : ""}</h1>
${detail ? `<p>${esc(detail)}</p>` : ""}</main>
<footer>screenshotbro.app</footer>
<aside>${[0, 2, 1].map((n) => `<img src="${images[n]}">`).join("")}</aside>
</body></html>`;
}

// Keep the full title visible even when a headline has a long product name.
async function fitCard() {
  await Promise.all([document.fonts.ready, ...Array.from(document.images, (img) => img.decode())]);
  const heading = document.querySelector("h1");
  const main = document.querySelector("main");
  for (let size = 66; size >= 36; size--) {
    heading.style.fontSize = size + "px";
    if (main.scrollHeight <= main.clientHeight && heading.scrollWidth <= heading.clientWidth) return size;
  }
  throw new Error("Title does not fit");
}

// Drives Chrome over the DevTools protocol (Node's built-in WebSocket, no
// dependencies) so the viewport is exactly 1200×630: `--screenshot` with
// `--window-size` loses ~90px to window chrome in the new headless mode.
async function startChrome(profileDir) {
  const proc = spawn(
    chrome,
    [
      "--headless=new",
      ...(process.env.CHROME_NO_SANDBOX === "1" ? ["--no-sandbox"] : []),
      "--disable-gpu",
      "--hide-scrollbars",
      "--remote-debugging-port=0",
      `--user-data-dir=${profileDir}`,
      "about:blank",
    ],
    { stdio: ["ignore", "ignore", "pipe"] },
  );
  const wsUrl = await new Promise((resolve, reject) => {
    let buffer = "";
    proc.stderr.on("data", (chunk) => {
      buffer += chunk;
      const match = buffer.match(/DevTools listening on (ws:\/\/\S+)/);
      if (match) resolve(match[1]);
    });
    proc.on("exit", (code) => reject(new Error(`Chrome exited (${code}) before DevTools was ready`)));
  });
  const socket = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = reject;
  });
  let nextId = 0;
  const pending = new Map();
  const listeners = new Set();
  socket.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
    } else {
      for (const listener of listeners) listener(message);
    }
  };
  const send = (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      pending.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params, sessionId }));
    });
  const waitFor = (method, sessionId) =>
    new Promise((resolve) => {
      const listener = (message) => {
        if (message.method === method && message.sessionId === sessionId) {
          listeners.delete(listener);
          resolve(message.params);
        }
      };
      listeners.add(listener);
    });
  return { proc, socket, send, waitFor };
}

mkdirSync(outDir, { recursive: true });
const work = mkdtempSync(join(tmpdir(), "og-"));
const browser = await startChrome(join(work, "profile"));
try {
  const { targetId } = await browser.send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await browser.send("Target.attachToTarget", { targetId, flatten: true });
  await browser.send("Page.enable", {}, sessionId);
  await browser.send(
    "Emulation.setDeviceMetricsOverride",
    { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false },
    sessionId,
  );
  for (const page of pages) {
    if (prefixes.length > 0 && !prefixes.some((prefix) => page.name.startsWith(prefix))) continue;
    const htmlPath = join(work, `${page.name}.html`);
    writeFileSync(htmlPath, renderCard(page));
    const loaded = browser.waitFor("Page.loadEventFired", sessionId);
    await browser.send("Page.navigate", { url: pathToFileURL(htmlPath).href }, sessionId);
    await loaded;
    const fit = await browser.send(
      "Runtime.evaluate",
      { expression: `(${fitCard})()`, awaitPromise: true },
      sessionId,
    );
    if (fit.exceptionDetails) throw new Error(`${page.name}: ${fit.exceptionDetails.exception.description}`);
    const format = page.name === "home" ? { format: "png" } : { format: "jpeg", quality: 91 };
    const { data } = await browser.send(
      "Page.captureScreenshot",
      { ...format, clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } },
      sessionId,
    );
    writeFileSync(join(root, "public", cardPath(page.name)), Buffer.from(data, "base64"));
    console.log(cardPath(page.name), fit.result.value);
  }
} finally {
  browser.socket.close();
  browser.proc.kill();
  rmSync(work, { recursive: true, force: true });
}

function cardPath(name) {
  return name === "home" ? "/og-image.png" : `/og/${name}.jpg`;
}

// A changed file gets a new URL even when a social network caches the previous card.
const paths = {};
for (const { name } of pages) {
  const path = cardPath(name);
  const file = join(root, "public", path);
  if (!existsSync(file)) continue;
  const version = createHash("sha256").update(readFileSync(file)).digest("hex").slice(0, 10);
  paths[name] = `${path}?v=${version}`;
}
writeFileSync(
  join(root, "app/config/og-images.ts"),
  `// Generated by scripts/generate-og-images.mjs. Run npm run og to update.
export const OG_IMAGES: Readonly<Record<string, string>> = ${JSON.stringify(paths, null, 2)};
`,
);
console.log(`${Object.keys(paths).length} social images listed in app/config/og-images.ts`);
