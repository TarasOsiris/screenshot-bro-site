import { useCallback, useEffect, useRef, useState } from "react";

import { StyleControls } from "~/components/tools/StyleControls";
import { CheckField, Choice, CopyButton, DropZone, Field, Message, useJob } from "~/components/tools/ui";
import { Button } from "~/components/ui/Button";
import {
  APPLE_FORMATS,
  BANNER_LAYOUTS,
  BANNER_SUB_MAX,
  BANNER_TITLE_MAX,
  PLAY_FORMATS,
  SAMPLE_BANNER,
  forbiddenWords,
  readBanner,
  renderBanner,
  type BannerAssets,
  type BannerDesign,
} from "~/lib/tools/banner";
import { DEVICES, PRESETS, deviceById, loadFont, loadFrame } from "~/lib/tools/design";
import { loadFiles, opaqueBlob, saveBlob, type LoadedImage } from "~/lib/tools/images";
import { shareUrl } from "~/lib/tools/share-state";
import { useSharedState } from "~/lib/tools/use-shared-state";
import { useObjectUrls } from "~/lib/tools/use-object-urls";
import { createZip } from "~/lib/tools/zip";

const PLAY_SAMPLE: BannerDesign = { ...SAMPLE_BANNER, device: "android", bare: true, style: PRESETS[1].style };

export function BannerMaker({ store }: { store: "apple" | "google" }) {
  const formats = store === "apple" ? APPLE_FORMATS : PLAY_FORMATS;
  const sample = store === "apple" ? SAMPLE_BANNER : PLAY_SAMPLE;
  const [design, setDesign] = useState(sample);
  const [formatId, setFormatId] = useState(formats[0].id);
  const [guides, setGuides] = useState(true);
  const [icon, setIcon] = useState<LoadedImage | null>(null);
  const [shots, setShots] = useState<LoadedImage[]>([]);
  const [previewError, setPreviewError] = useState(false);
  const { busy, error, setError, run } = useJob();
  const canvas = useRef<HTMLCanvasElement>(null);
  const format = formats.find((item) => item.id === formatId)!;
  const device = deviceById(design.device);
  const patch = (value: Partial<BannerDesign>) => setDesign((current) => ({ ...current, ...value }));
  const words = forbiddenWords(store, `${design.title}\n${design.sub}`);
  const hasScreens = design.layout !== "text";

  useSharedState((state) => setDesign(readBanner(state, sample)));

  useObjectUrls([icon?.url, ...shots.map((shot) => shot.url)]);

  const assets = useCallback(async (): Promise<BannerAssets> => {
    const [frame] = await Promise.all([
      design.bare ? null : loadFrame(design.device, design.color),
      loadFont(design.style.font, design.title + design.sub),
    ]);
    return { icon: icon?.image ?? null, frame, shots: shots.map((shot) => shot.image) };
  }, [design, icon, shots]);

  useEffect(() => {
    let cancelled = false;
    assets()
      .then((loaded) => {
        const target = canvas.current;
        if (cancelled || !target) return;
        const source = renderBanner(design, loaded, format, Math.min(format.width, 1600));
        target.width = source.width;
        target.height = source.height;
        target.getContext("2d")?.drawImage(source, 0, 0);
        setPreviewError(false);
      })
      .catch(() => !cancelled && setPreviewError(true));
    return () => {
      cancelled = true;
    };
  }, [assets, design, format]);

  async function add(files: File[], kind: "icon" | "shots") {
    const { loaded, problem } = await loadFiles(files.slice(0, 2));
    if (kind === "icon" && loaded[0]) setIcon(loaded[0]);
    if (kind === "shots" && loaded.length) {
      setShots(loaded);
      if (!hasScreens) patch({ layout: loaded.length > 1 ? "two" : "one" });
    }
    setError(problem);
  }

  const download = () => run("Makes the PNG…", async () => saveBlob(await opaqueBlob(renderBanner(design, await assets(), format)), `${format.file}.png`));
  const downloadAll = () =>
    run("Makes the files…", async (progress) => {
      const loaded = await assets();
      const files = [];
      for (const item of formats) {
        progress(`Makes file ${files.length + 1} of ${formats.length}…`);
        await new Promise((resolve) => setTimeout(resolve));
        files.push({ name: `${item.file}.png`, data: await opaqueBlob(renderBanner(design, loaded, item)) });
      }
      saveBlob(await createZip(files), "app-store-creative-assets.zip");
    });

  const [x, y, w, h] = format.safe;
  const percent = (value: number, total: number) => `${(value / total) * 100}%`;

  return (
    <div className="soft-panel overflow-clip rounded-3xl">
      <div className="bg-surface-overlay px-4 pt-4 sm:px-6 sm:pt-6">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          {formats.length > 1 ? (
            <Choice label="Format" hideLabel options={formats} value={formatId} onChange={setFormatId} />
          ) : (
            <p className="text-sm font-medium text-ink/75 tabular-nums">{format.width} × {format.height} px</p>
          )}
          <CheckField label={store === "apple" ? "Show Apple's safe area" : "Show the play button and the margins"} checked={guides} onChange={setGuides} />
        </div>
      </div>
      {/* On a phone the preview stays in view while you edit below it. */}
      <div className="sticky top-16 z-10 border-b border-border bg-surface-overlay p-4 max-sm:shadow-md sm:static sm:p-6">
        <div className="relative mx-auto overflow-hidden rounded-xl" style={{ aspectRatio: `${format.width} / ${format.height}`, maxWidth: `calc(34rem * ${format.width / format.height})` }}>
          <canvas ref={canvas} role="img" aria-label={`Preview: ${design.title}`} className="block h-full w-full" />
          {guides ? (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <span
                className="absolute rounded-sm border-2 border-dashed border-white shadow-[0_0_0_1px_rgba(0,0,0,0.55),inset_0_0_0_1px_rgba(0,0,0,0.55)]"
                style={{ left: percent(x, format.width), top: percent(y, format.height), width: percent(w, format.width), height: percent(h, format.height) }}
              />
              {store === "google" ? (
                <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-xl text-white">▶</span>
              ) : null}
            </div>
          ) : null}
        </div>
        {formats.length > 1 ? <p className="mt-3 text-center text-sm text-ink/60 tabular-nums">{format.width} × {format.height} px, safe area {w} × {h} px</p> : null}
        {previewError ? <div className="mt-3"><Message>The device frame did not load. Check your connection and reload the page.</Message></div> : null}
      </div>

      <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-3">
        <section aria-label="Content" className="space-y-5">
          <h2 className="font-display text-lg font-semibold text-ink">Content</h2>
          <Field label="Headline" hint={`${design.title.length}/${BANNER_TITLE_MAX}`}>
            {(id) => <textarea id={id} rows={2} dir="auto" maxLength={BANNER_TITLE_MAX} className="tool-input" value={design.title} onChange={(event) => patch({ title: event.target.value })} />}
          </Field>
          <Field label="Second line (optional)" hint={`${design.sub.length}/${BANNER_SUB_MAX}`}>
            {(id) => <textarea id={id} rows={2} dir="auto" maxLength={BANNER_SUB_MAX} className="tool-input" value={design.sub} onChange={(event) => patch({ sub: event.target.value })} />}
          </Field>
          {words.length ? (
            <Message tone="info">
              {store === "google" ? "Google" : "Apple"} asks you not to use this in the picture: {words.join(", ")}.
            </Message>
          ) : null}
          <Choice label="Layout" options={BANNER_LAYOUTS} value={design.layout} onChange={(layout) => patch({ layout })} />
        </section>

        <section aria-label="Style" className="space-y-5">
          <h2 className="font-display text-lg font-semibold text-ink">Style</h2>
          <StyleControls style={design.style} onChange={(style) => patch({ style })} />
        </section>

        <section aria-label="Pictures and download" className="space-y-5">
          <h2 className="font-display text-lg font-semibold text-ink">Pictures and file</h2>
          <DropZone compact multiple label={shots.length ? "Replace the app screens" : "Add app screens"} note="1 or 2 screenshots" onFiles={(files) => add(files, "shots")} />
          <DropZone compact label={icon ? "Replace the logo" : "Add a logo (optional)"} note="Square picture" onFiles={(files) => add(files, "icon")} />
          {icon ? <Button variant="ghost" size="sm" onClick={() => setIcon(null)}>Remove the logo</Button> : null}
          {hasScreens ? (
            <>
              <CheckField label="Show a device frame" checked={!design.bare} onChange={(on) => patch({ bare: !on })} note={store === "google" ? "Google recommends pictures without devices." : undefined} />
              <Field label="Shape of the screen">
                {(id) => (
                  <select
                    id={id}
                    className="tool-input"
                    value={design.device}
                    onChange={(event) => {
                      const next = DEVICES.find((item) => item.id === event.target.value)!;
                      patch({ device: next.id, color: next.colors[0].id });
                    }}
                  >
                    {DEVICES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                  </select>
                )}
              </Field>
              {design.bare ? null : <Choice label="Frame color" options={device.colors} value={design.color} onChange={(color) => patch({ color })} />}
            </>
          ) : null}
          <Button className="w-full" onClick={download} disabled={busy !== null}>{busy ?? `Download ${format.width} × ${format.height} PNG`}</Button>
          <div className="flex flex-wrap gap-2">
            {formats.length > 1 ? <Button variant="secondary" size="sm" onClick={downloadAll} disabled={busy !== null}>Download all {formats.length} formats</Button> : null}
            <CopyButton label="Copy link to this design" text={() => shareUrl(design)} />
          </div>
          <p className="text-xs leading-relaxed text-ink/60">The link holds the text and the style. It does not hold your pictures.</p>
          {error ? <Message>{error}</Message> : null}
        </section>
      </div>
    </div>
  );
}
