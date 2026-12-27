import { useRef, useState } from "react";
import { Link } from "react-router";

import { AppPicker } from "~/components/tools/AppPicker";
import { AppleImage } from "~/components/tools/AppleImage";
import { CopyButton, Message, StatusMark, useJob } from "~/components/tools/ui";
import { Button } from "~/components/ui/Button";
import { SITE_HOST } from "~/config/site";
import { asCountry, lookupApp, parseAppId, type CountryId, type StoreApp } from "~/lib/tools/app-store-api";
import { canvasBlob, createCanvas, fileSlug, loadImage, saveBlob } from "~/lib/tools/images";
import { GRID_H, GRID_W, background, colorName, connectedPairs, hex, luminance, samePictures, type Grid } from "~/lib/tools/picture-measure";
import { asText, keepState, shareUrl } from "~/lib/tools/share-state";
import { useSharedState } from "~/lib/tools/use-shared-state";
import { COLOR_SWATCHES, appleImage, galleryPath, longDate, summarize, type CategorySummary, type ColorName, type GalleryApp, type GalleryCategory } from "~/lib/store-gallery";

type Measured = { color: string; name: ColorName; dark: boolean; connected: number; same: [number, number][]; landscape: number };
type Check = { ok: boolean | null; title: string; text: string };
type Report = {
  app: StoreApp;
  country: CountryId;
  measured: Measured | null;
  category: GalleryCategory | null;
};

async function measure(app: StoreApp): Promise<Measured | null> {
  try {
    const images = await Promise.all(app.shots.map((path) => loadImage(appleImage(path, 240, 480, "jpg"), "anonymous")));
    const { ctx } = createCanvas(GRID_W, GRID_H);
    const grids = images.map((image): Grid => {
      ctx.drawImage(image, 0, 0, GRID_W, GRID_H);
      const { data } = ctx.getImageData(0, 0, GRID_W, GRID_H);
      return Uint8Array.from({ length: GRID_W * GRID_H * 3 }, (_, i) => data[Math.floor(i / 3) * 4 + (i % 3)]);
    });
    const first = background(grids[0]);
    return {
      color: `#${hex(first)}`,
      name: colorName(first),
      dark: luminance(first) < 0.5,
      connected: connectedPairs(grids),
      same: samePictures(grids),
      landscape: images.filter((image) => image.naturalWidth > image.naturalHeight).length,
    };
  } catch {
    return null;
  }
}

async function loadGenre(genre: string): Promise<GalleryCategory | null> {
  const slug = genre.toLowerCase().replace(/&/g, " ").trim().replace(/\s+/g, "-");
  try {
    const response = await fetch(`/data/app-store-screenshots/${slug}.json`);
    return response.ok ? ((await response.json()) as GalleryCategory) : null;
  } catch {
    return null;
  }
}

function buildChecks(app: StoreApp, measured: Measured | null, summary: CategorySummary | null): Check[] {
  const count = app.shots.length;
  const noPixels = "The pictures did not load, so this check did not run.";
  return [
    {
      ok: count >= 3,
      title: "Three or more screenshots",
      text: count >= 3 ? `The listing has ${count}. The search results can show the first three.` : `The listing has ${count}. The search results can show three, so a part of the space is empty.`,
    },
    summary
      ? {
          ok: count >= summary.median,
          title: "Enough for the category",
          text: `The listing has ${count}. The median of the top ${summary.apps} ${summary.name} apps is ${summary.median}.`,
        }
      : { ok: null, title: "Enough for the category", text: "There is no chart data for this category." },
    {
      ok: measured ? measured.same.length === 0 : null,
      title: "No repeated screenshots",
      text: !measured
        ? noPixels
        : measured.same.length
          ? `These pictures are almost the same: ${measured.same.map(([a, b]) => `${a} and ${b}`).join(", ")}. Use each place for a different idea.`
          : "Each picture is different.",
    },
    {
      ok: measured ? measured.landscape === 0 || measured.landscape === count : null,
      title: "One orientation",
      text: !measured
        ? noPixels
        : measured.landscape === 0
          ? "All pictures are in portrait."
          : measured.landscape === count
            ? "All pictures are in landscape. The search results then show only the first one."
            : `${measured.landscape} of ${count} pictures are in landscape. A set with two orientations is not aligned on the product page.`,
    },
    app.universal
      ? {
          ok: app.ipadShots.length > 0,
          title: "Screenshots for iPad",
          text: app.ipadShots.length ? `The app runs on iPad and has ${app.ipadShots.length} iPad screenshots.` : "The app runs on iPad, but the listing has no iPad screenshots.",
        }
      : { ok: null, title: "Screenshots for iPad", text: "The app is only for iPhone, so this check does not apply." },
    {
      ok: app.languages > 1,
      title: "More than one app language",
      text:
        app.languages > 1
          ? `The app supports ${app.languages} languages. Examine if the screenshots are translated too.`
          : "The app supports one language. Translated screenshots help people in other countries, also before you translate the app.",
    },
  ];
}

export function ScreenshotReport() {
  const [country, setCountry] = useState<CountryId>("us");
  const [report, setReport] = useState<Report | null>(null);
  const { busy, error, run } = useJob();
  const heading = useRef<HTMLHeadingElement>(null);

  const openReport = (getApp: () => Promise<StoreApp>, store: CountryId, fromUser: boolean) =>
    run("Measures the screenshots…", async (_, isCurrent) => {
      const app = await getApp();
      if (!isCurrent()) return;
      if (!app.shots.length) {
        setReport(null);
        throw new Error(`Apple's public data has no iPhone screenshots for ${app.name}. This can occur for apps that are only for iPad, Mac or Apple TV.`);
      }
      const [measured, category] = await Promise.all([measure(app), loadGenre(app.genre)]);
      if (!isCurrent()) return;
      setReport({ app, country: store, measured, category });
      keepState({ app: app.id, country: store });
      if (fromUser) requestAnimationFrame(() => heading.current?.focus());
    }, true);

  useSharedState((state) => {
    const id = parseAppId(asText(state.app, "", 12));
    if (!id) return;
    const store = asCountry(asText(state.country, "us", 2));
    setCountry(store);
    openReport(() => lookupApp(id, store), store, false);
  });

  return (
    <div className="space-y-6">
      <div className="soft-panel rounded-3xl p-5 sm:p-7">
        <AppPicker country={country} onCountry={setCountry} onPick={(app, store) => openReport(async () => app, store, true)} disabled={busy !== null} />
        <div aria-live="polite">{busy ? <p className="mt-4 text-sm text-ink/70">{busy}</p> : null}</div>
        {error ? <div className="mt-4"><Message>{error}</Message></div> : null}
        {!report && !busy ? (
          <p className="mt-4 text-sm text-ink/60">
            To see an example, open the report for{" "}
            <button type="button" className="-my-3 min-h-11 font-medium text-accent-light underline underline-offset-4" onClick={() => openReport(() => lookupApp("570060128", "us"), "us", true)}>
              Duolingo
            </button>.
          </p>
        ) : null}
      </div>
      {report ? <ReportView report={report} heading={heading} /> : null}
    </div>
  );
}

function ReportView({ report, heading }: { report: Report; heading: React.RefObject<HTMLHeadingElement | null> }) {
  const { app, country, measured, category } = report;
  const summary = category && summarize(category.slug, category.name, category.apps);
  const checks = buildChecks(app, measured, summary);
  const counted = checks.filter((check) => check.ok !== null);
  const passed = counted.filter((check) => check.ok).length;
  const rank = category?.apps.find((item) => item.id === app.id)?.k ?? null;
  const share = useJob();

  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-3xl p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-4">
          <AppleImage src={appleImage(app.icon, 160, 160)} alt="" width={64} height={64} className="h-16 w-16 rounded-2xl" />
          <div className="min-w-0 flex-1">
            <h2 ref={heading} tabIndex={-1} className="font-display text-2xl font-bold tracking-tight text-ink outline-none">{app.name}</h2>
            <p className="text-sm text-ink/60">
              {app.seller} · {app.genre}
              {rank ? ` · number ${rank} in the US free chart on ${longDate(category!.date)}` : ""}
            </p>
          </div>
          <p className="basis-full font-display text-xl font-bold text-ink sm:basis-auto">{passed} of {counted.length} checks passed</p>
        </div>
        <div className="tool-row mt-5 pb-2" tabIndex={0} role="group" aria-label={`Screenshots of ${app.name}`}>
          {app.shots.map((path, i) => (
            <AppleImage key={path} src={appleImage(path, 460, 640)} alt={`Screenshot ${i + 1}`} loading="eager" className="h-64 w-auto max-w-none flex-none rounded-xl" />
          ))}
        </div>
        <ul className="mt-6 grid gap-x-8 gap-y-5 md:grid-cols-2">
          {checks.map((check) => (
            <li key={check.title} className="flex gap-3">
              <StatusMark ok={check.ok} />
              <div>
                <p className="font-medium text-ink">
                  {check.title}
                  <span className="sr-only">: {check.ok === null ? "not applicable" : check.ok ? "passed" : "not passed"}</span>
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-ink/65">{check.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-border pt-5">
          <CopyButton label="Copy link to this report" text={() => shareUrl({ app: app.id, country })} />
          <Button variant="secondary" size="sm" disabled={share.busy !== null} onClick={() => share.run("Makes the picture…", () => savePicture(app, checks, passed, counted.length))}>
            {share.busy ?? "Save as a picture"}
          </Button>
          <a data-other-app href={app.url} target="_blank" rel="noopener" className="px-2 py-2 text-sm font-medium text-accent-light underline-offset-4 hover:underline">Open in the App Store</a>
          {share.error ? <Message>{share.error}</Message> : null}
        </div>
      </section>

      {category && summary ? (
        <>
          {measured ? <ColorComparison measured={measured} summary={summary} date={category.date} /> : null}
          <Crowd app={app} category={category} rank={rank} />
        </>
      ) : (
        <Message tone="info">
          There is no chart data for the category “{app.genre}”. The <Link className="underline" to="/app-store-screenshot-statistics">statistics page</Link> has the numbers for all categories.
        </Message>
      )}
    </div>
  );
}

function ColorComparison({ measured, summary, date }: { measured: Measured; summary: CategorySummary; date: string }) {
  const own = Math.round(summary.colors[measured.name]);
  const colors = (Object.keys(summary.colors) as ColorName[]).filter((name) => summary.colors[name] > 0).sort((a, b) => summary.colors[b] - summary.colors[a]);
  return (
    <section className="soft-panel rounded-3xl p-5 sm:p-7">
      <h2 className="font-display text-xl font-bold tracking-tight text-ink">Color of the first screenshot</h2>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink/70">
        <span aria-hidden="true" className="me-2 inline-block h-4 w-4 rounded border border-ink/30 align-[-2px]" style={{ background: measured.color }} />
        The background is {measured.name}. {own}% of the top {summary.apps} {summary.name} apps also start with {measured.name}, and{" "}
        {Math.round(measured.dark ? summary.dark : 100 - summary.dark)}% have a {measured.dark ? "dark" : "light"} first screenshot.
        {measured.connected ? " Your set has connected screenshots." : ""}
      </p>
      <div className="mt-5 flex h-9 gap-0.5 overflow-hidden rounded-lg" aria-hidden="true">
        {colors.map((name) => (
          <span key={name} title={`${name}: ${Math.round(summary.colors[name])}%`} className="border border-ink/20" style={{ flexGrow: summary.colors[name], flexBasis: 0, background: COLOR_SWATCHES[name] }} />
        ))}
      </div>
      <p className="mt-2 text-sm text-ink/60">
        {colors.slice(0, 5).map((name) => `${name} ${Math.round(summary.colors[name])}%`).join(", ")}. US top free chart, {longDate(date)}.
      </p>
    </section>
  );
}

type CrowdApp = { id: string; name: string; seller: string; icon: string; shots: string[]; label: string; own: boolean };

function Crowd({ app, category, rank }: { app: StoreApp; category: GalleryCategory; rank: number | null }) {
  const toCard = (item: GalleryApp): CrowdApp => ({ id: item.id, name: item.n, seller: item.s, icon: item.i, shots: item.p, label: `Number ${item.k}`, own: false });
  const others = category.apps.filter((item) => item.id !== app.id);
  // The place in the list: the list leaves out apps with no screenshots.
  const place = category.apps.findIndex((item) => item.id === app.id);
  // The neighbours in the chart, or the leaders if the app is not in it.
  const from = place < 0 ? 0 : Math.min(Math.max(0, place - 3), others.length - 5);
  const cards = others.slice(from, from + 5).map(toCard);
  cards.splice(place < 0 ? 2 : Math.min(place - from, 5), 0, {
    id: app.id,
    name: app.name,
    seller: app.seller,
    icon: app.icon,
    shots: app.shots,
    label: rank ? `Number ${rank}` : "This app",
    own: true,
  });

  return (
    <section className="soft-panel rounded-3xl p-5 sm:p-7">
      <h2 className="font-display text-xl font-bold tracking-tight text-ink">Next to the other apps</h2>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink/70">
        {rank ? "The apps next to it in the chart." : `The first five ${category.name} apps in the chart, with this app between them.`} Look for one second. Is it clear which app does what?
      </p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <li key={card.id} className={`rounded-2xl border p-3 ${card.own ? "border-accent ring-2 ring-accent/40" : "border-border"}`}>
            <div className="flex items-center gap-2.5">
              <AppleImage src={appleImage(card.icon, 96, 96)} alt="" width={36} height={36} className="h-9 w-9 rounded-lg" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{card.name}</p>
                <p className={`truncate text-xs ${card.own ? "font-medium text-accent-light" : "text-ink/60"}`}>{card.label}</p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {card.shots.slice(0, 3).map((path) => (
                <AppleImage key={path} src={appleImage(path, 300, 600)} alt="" className="aspect-[9/19.5] w-full rounded-lg bg-ink/5 object-cover" />
              ))}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm">
        <Link to={galleryPath(category.slug)} className="text-accent-light underline underline-offset-4 hover:text-ink">
          See all {category.apps.length} {category.name} apps
        </Link>
      </p>
    </section>
  );
}

// A picture of the report for a chat or a post.
async function savePicture(app: StoreApp, checks: Check[], passed: number, total: number) {
  const [icon, ...shots] = await Promise.all([
    loadImage(appleImage(app.icon, 200, 200, "png"), "anonymous"),
    ...app.shots.slice(0, 5).map((path) => loadImage(appleImage(path, 600, 700, "jpg"), "anonymous")),
  ]);
  await document.fonts.load('700 40px "Familjen Grotesk Variable"', app.name);
  const { canvas, ctx } = createCanvas(1200, 630);
  const font = (weight: number, size: number) => (ctx.font = `${weight} ${size}px "Familjen Grotesk Variable", system-ui, sans-serif`);
  const cut = (text: string, width: number) => {
    let out = text;
    while (out.length > 1 && ctx.measureText(out).width > width) out = `${out.slice(0, -2)}…`;
    return out;
  };
  ctx.fillStyle = "#fbfaf8";
  ctx.fillRect(0, 0, 1200, 630);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(56, 52, 96, 96, 22);
  ctx.clip();
  ctx.drawImage(icon, 56, 52, 96, 96);
  ctx.restore();
  ctx.fillStyle = "#050507";
  font(700, 42);
  ctx.fillText(cut(app.name, 640), 176, 98);
  ctx.fillStyle = "#5b5b63";
  font(500, 26);
  ctx.fillText("Screenshot report", 176, 136);
  ctx.textAlign = "right";
  ctx.fillStyle = "#0356b5";
  font(700, 48);
  ctx.fillText(`${passed} of ${total} checks`, 1144, 112);
  ctx.textAlign = "left";

  let x = 56;
  for (const shot of shots) {
    // One landscape picture fills the width.
    const scale = Math.min(380 / shot.naturalHeight, 688 / shot.naturalWidth);
    const height = shot.naturalHeight * scale;
    const width = shot.naturalWidth * scale;
    if (x + width > 744) break;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, 188, width, height, 16);
    ctx.clip();
    ctx.drawImage(shot, x, 188, width, height);
    ctx.restore();
    x += width + 14;
  }
  checks.forEach((check, i) => {
    const y = 218 + i * 62;
    ctx.fillStyle = check.ok === null ? "#8a8a92" : check.ok ? "#0f7a58" : "#b45309";
    font(700, 28);
    ctx.fillText(check.ok === null ? "–" : check.ok ? "✓" : "!", 776, y);
    ctx.fillStyle = "#1e1e26";
    font(500, 25);
    ctx.fillText(cut(check.title, 330), 812, y);
  });
  ctx.fillStyle = "#5b5b63";
  font(500, 22);
  ctx.textAlign = "right";
  ctx.fillText(`${SITE_HOST}/tools`, 1144, 600);
  saveBlob(await canvasBlob(canvas, "image/png"), `${fileSlug(app.name, "app")}-screenshot-report.png`);
}
