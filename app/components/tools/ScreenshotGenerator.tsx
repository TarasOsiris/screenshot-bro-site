import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { StyleControls } from "~/components/tools/StyleControls";
import { CheckField, Choice, CopyButton, DropZone, Field, Message, useJob } from "~/components/tools/ui";
import { Button } from "~/components/ui/Button";
import {
  DEVICES,
  LAYOUTS,
  MAX_SLIDES,
  PRESETS,
  SUB_MAX,
  TITLE_MAX,
  deviceById,
  loadFont,
  loadFrame,
  readSetDesign,
  renderSet,
  resolveLayouts,
  storeLimits,
  type LayoutId,
  type SetDesign,
  type Slide,
} from "~/lib/tools/design";
import { loadFiles, opaqueBlob, saveBlob, type LoadedImage } from "~/lib/tools/images";
import { shareUrl } from "~/lib/tools/share-state";
import { useSharedState } from "~/lib/tools/use-shared-state";
import { useObjectUrls } from "~/lib/tools/use-object-urls";
import { createZip, type ZipFile } from "~/lib/tools/zip";

type EditorSlide = Slide & { key: string; image: LoadedImage | null };

let nextKey = 0;
const makeSlide = (slide: Slide, image: LoadedImage | null = null): EditorSlide => ({ ...slide, image, key: `slide-${++nextKey}` });

const SAMPLE: SetDesign = {
  device: "iphone",
  color: "black",
  align: "center",
  style: PRESETS[0].style,
  slides: [
    { layout: "top", title: "Say the main benefit first", sub: "" },
    { layout: "across", title: "Show the best screen", sub: "" },
    { layout: "top", title: "One idea for each picture", sub: "" },
    { layout: "bottom", title: "Name a feature that people search for", sub: "" },
    { layout: "tilt", title: "End with a reason to start", sub: "" },
  ],
};

// Puts pictures on the empty screens that show one, then on new screens.
function fillSlides(slides: readonly EditorSlide[], pictures: readonly LoadedImage[], max: number) {
  const queue = pictures.slice();
  const shows = (list: readonly EditorSlide[], i: number) => !["second", "text"].includes(resolveLayouts(list)[i]);
  const places = (list: readonly EditorSlide[]) => list.filter((item, i) => !item.image && shows(list, i)).length + Math.max(0, max - list.length);
  let next = slides.slice();
  // A device across two screens uses two places for one picture.
  if (places(next) < queue.length) next = next.map((item) => (item.layout === "across" ? { ...item, layout: "tilt" } : item));
  next = next.map((item, i) => (!item.image && shows(next, i) && queue.length ? { ...item, image: queue.shift()! } : item));
  while (queue.length && next.length < max) next.push(makeSlide(NEW_SLIDE, queue.shift()!));
  return { next, unused: queue };
}

const NEW_SLIDE: Slide = { layout: "top", title: "Your next headline", sub: "" };

export function ScreenshotGenerator() {
  const [base, setBase] = useState<Omit<SetDesign, "slides">>(SAMPLE);
  // Fixed keys here, so the server and the browser render the same markup.
  const [slides, setSlides] = useState<EditorSlide[]>(() => SAMPLE.slides.map((slide, i) => ({ ...slide, image: null, key: `sample-${i}` })));
  const [selected, setSelected] = useState("sample-0");
  const [skippedSizes, setSkippedSizes] = useState<string[]>([]);
  const [format, setFormat] = useState<"png" | "jpeg">("png");
  const [notice, setNotice] = useState<string | null>(null);
  const { busy, error, run } = useJob();

  const design: SetDesign = useMemo(
    () => ({ ...base, slides: slides.map(({ layout, title, sub }) => ({ layout, title, sub })) }),
    [base, slides],
  );
  const device = deviceById(base.device);
  const index = Math.max(0, slides.findIndex((slide) => slide.key === selected));
  const slide = slides[index];
  const layouts = resolveLayouts(design.slides);
  const limits = storeLimits(base.device);
  const sizeKey = (size: { width: number; height: number }) => `${size.width}x${size.height}`;
  const sizes = device.sizes.filter((size) => !skippedSizes.includes(sizeKey(size)));

  useSharedState((state) => {
    const { slides: shared, ...rest } = readSetDesign(state, SAMPLE);
    const next = shared.map((item) => makeSlide(item));
    setBase(rest);
    setSlides(next);
    setSelected(next[0].key);
  });

  useObjectUrls(slides.map((item) => item.image?.url));
  // The slides after the last edit: a visitor can type while pictures load.
  const latest = useRef(slides);
  latest.current = slides;

  const patchSlide = (patch: Partial<EditorSlide>) =>
    setSlides((list) => list.map((item) => (item.key === slide.key ? { ...item, ...patch } : item)));

  async function addPictures(files: File[], onlySelected = false) {
    const { loaded, problem } = await loadFiles(files.slice(0, MAX_SLIDES));
    const messages = problem ? [problem] : [];
    if (onlySelected && loaded[0]) patchSlide({ image: loaded[0] });
    else if (loaded.length) {
      const { next, unused } = fillSlides(latest.current, loaded, limits.max);
      unused.forEach((item) => URL.revokeObjectURL(item.url));
      const extra = unused.length + Math.max(0, files.length - MAX_SLIDES);
      if (extra) messages.push(`${limits.store} accepts ${limits.max} screenshots, so ${extra} of the pictures were not added.`);
      latest.current = next;
      setSlides(next);
    }
    setNotice(messages.join(" ") || null);
  }

  function move(step: -1 | 1) {
    const target = index + step;
    if (target < 0 || target >= slides.length) return;
    const next = slides.slice();
    [next[index], next[target]] = [next[target], next[index]];
    setSlides(next);
  }

  function remove() {
    const next = slides.filter((item) => item.key !== slide.key);
    setSlides(next);
    setSelected(next[Math.min(index, next.length - 1)].key);
  }

  function add() {
    const next = makeSlide(NEW_SLIDE);
    setSlides([...slides, next]);
    setSelected(next.key);
  }

  const assets = useCallback(async () => {
    const [frame] = await Promise.all([
      loadFrame(design.device, design.color),
      loadFont(design.style.font, design.slides.map((item) => item.title + item.sub).join(" ")),
    ]);
    return { frame, shots: slides.map((item) => item.image?.image ?? null) };
  }, [design, slides]);

  const download = () =>
    run("Prepares the files…", async (progress) => {
      const loaded = await assets();
      const files: ZipFile[] = [];
      const total = sizes.length * slides.length;
      for (const size of sizes) {
        for (let i = 0; i < slides.length; i += 1) {
          progress(`Makes picture ${files.length + 1} of ${total}…`);
          // Lets the browser show the progress between two pictures.
          await new Promise((resolve) => setTimeout(resolve));
          const canvas = renderSet(design, loaded, size.width, size.height, i, i + 1);
          files.push({
            name: `${design.device}-${sizeKey(size)}/${String(i + 1).padStart(2, "0")}.${format === "png" ? "png" : "jpg"}`,
            data: await opaqueBlob(canvas, format),
          });
        }
      }
      saveBlob(await createZip(files), "app-store-screenshots.zip");
    });

  const downloadStrip = () =>
    run("Makes the picture…", async () => {
      const height = 1400;
      const width = Math.round((height * device.sizes[0].width) / device.sizes[0].height);
      saveBlob(await opaqueBlob(renderSet(design, await assets(), width, height, 0, slides.length, 28), "png"), "screenshot-set.png");
    });

  return (
    <div className="soft-panel overflow-clip rounded-3xl">
      {/* On a phone the preview stays in view while you edit below it. */}
      <div className="sticky top-16 z-10 bg-surface-overlay px-4 pt-4 max-sm:shadow-md sm:static sm:px-6 sm:pt-6">
        <Strip design={design} assets={assets} selected={index} onSelect={(i) => setSelected(slides[i].key)} />
      </div>
      <div className="border-b border-border bg-surface-overlay px-4 pb-4 sm:px-6 sm:pb-6">
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <Button variant="secondary" size="sm" onClick={() => move(-1)} disabled={index === 0}>Move left</Button>
          <Button variant="secondary" size="sm" onClick={() => move(1)} disabled={index === slides.length - 1}>Move right</Button>
          <Button variant="secondary" size="sm" onClick={remove} disabled={slides.length === 1}>Remove</Button>
          <Button variant="secondary" size="sm" onClick={add} disabled={slides.length >= limits.max}>Add a screen</Button>
          <p className="ms-auto text-sm text-ink/60 tabular-nums">Screen {index + 1} of {slides.length}</p>
        </div>
      </div>

      <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-3">
        <section aria-label="Selected screen" className="space-y-5">
          <h2 className="font-display text-lg font-semibold text-ink">Screen {index + 1}</h2>
          <Field label="Headline" hint={`${slide.title.length}/${TITLE_MAX}`}>
            {(id) => (
              <textarea id={id} rows={2} maxLength={TITLE_MAX} dir="auto" className="tool-input" value={slide.title} onChange={(event) => patchSlide({ title: event.target.value })} />
            )}
          </Field>
          <Field label="Second line (optional)" hint={`${slide.sub.length}/${SUB_MAX}`}>
            {(id) => (
              <textarea id={id} rows={2} maxLength={SUB_MAX} dir="auto" className="tool-input" value={slide.sub} onChange={(event) => patchSlide({ sub: event.target.value })} />
            )}
          </Field>
          <Field label="Layout">
            {(id) => (
              <select id={id} className="tool-input" value={slide.layout} onChange={(event) => patchSlide({ layout: event.target.value as LayoutId })}>
                {LAYOUTS.map((layout) => <option key={layout.id} value={layout.id}>{layout.label}</option>)}
              </select>
            )}
          </Field>
          {layouts[index] === "second" ? (
            <Message tone="info">This screen shows the second half of the device from screen {index}. Its own layout and picture are not used.</Message>
          ) : slide.layout === "across" && index === slides.length - 1 ? (
            <Message tone="info">“Across two screens” needs a screen after this one. Add a screen to see it.</Message>
          ) : null}
          {slide.image ? (
            <div className="flex items-center gap-3 rounded-2xl border border-border p-3">
              <img src={slide.image.url} alt="" className="h-14 w-10 rounded-md object-cover object-top" />
              <p className="min-w-0 flex-1 truncate text-sm text-ink/75">{slide.image.name}</p>
              <Button variant="ghost" size="sm" onClick={() => patchSlide({ image: null })}>Remove</Button>
            </div>
          ) : null}
          <DropZone
            compact
            label={slide.image ? "Replace this picture" : "Add a picture for this screen"}
            onFiles={(files) => addPictures(files, true)}
          />
        </section>

        <section aria-label="Design of the set" className="space-y-5">
          <h2 className="font-display text-lg font-semibold text-ink">All screens</h2>
          <StyleControls style={base.style} onChange={(style) => setBase({ ...base, style })} />
          <Choice
            label="Text position"
            options={[{ id: "center", label: "Center" }, { id: "left", label: "Left" }]}
            value={base.align}
            onChange={(align) => setBase({ ...base, align })}
          />
        </section>

        <section aria-label="Device and download" className="space-y-5">
          <h2 className="font-display text-lg font-semibold text-ink">Device and files</h2>
          <DropZone
            multiple
            compact
            label="Add all your screenshots"
            note={`Drop up to ${limits.max} files. They fill the screens in order.`}
            onFiles={(files) => addPictures(files)}
          />
          <Field label="Device">
            {(id) => (
              <select
                id={id}
                className="tool-input"
                value={base.device}
                onChange={(event) => {
                  const next = DEVICES.find((item) => item.id === event.target.value)!;
                  setBase({ ...base, device: next.id, color: next.colors[0].id });
                  setSkippedSizes([]);
                }}
              >
                {DEVICES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            )}
          </Field>
          <Choice label="Frame color" options={device.colors} value={base.color} onChange={(color) => setBase({ ...base, color })} />
          <fieldset>
            <legend className="text-sm font-medium text-ink/80">Sizes in the ZIP file</legend>
            {device.sizes.map((size) => (
              <CheckField
                key={sizeKey(size)}
                label={`${size.width} × ${size.height}`}
                note={size.label}
                checked={!skippedSizes.includes(sizeKey(size))}
                onChange={(on) => setSkippedSizes((list) => (on ? list.filter((key) => key !== sizeKey(size)) : [...list, sizeKey(size)]))}
              />
            ))}
          </fieldset>
          <Choice
            label="Format"
            options={[{ id: "png", label: "PNG, 24-bit" }, { id: "jpeg", label: "JPEG" }]}
            value={format}
            onChange={setFormat}
          />
          {slides.length < limits.min || slides.length > limits.max ? (
            <Message tone="info">{limits.store} accepts {limits.min} to {limits.max} screenshots. This set has {slides.length}.</Message>
          ) : null}
          <Button className="w-full" onClick={download} disabled={busy !== null || sizes.length === 0}>
            {busy ?? `Download ${sizes.length * slides.length} pictures`}
          </Button>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={downloadStrip} disabled={busy !== null}>Save one wide picture</Button>
            <CopyButton label="Copy link to this design" text={() => shareUrl(design)} />
          </div>
          <p className="text-xs leading-relaxed text-ink/60">
            The link holds the text and the style. It does not hold your screenshots.
          </p>
          {error ? <Message>{error}</Message> : null}
          {notice ? <Message>{notice}</Message> : null}
        </section>
      </div>
    </div>
  );
}

// The canvas height; h-110 below shows it at this size on a wide screen.
const PREVIEW_HEIGHT = 440;

function Strip({
  design,
  assets,
  selected,
  onSelect,
}: {
  design: SetDesign;
  assets: () => Promise<{ frame: HTMLImageElement | null; shots: (HTMLImageElement | null)[] }>;
  selected: number;
  onSelect: (index: number) => void;
}) {
  const canvases = useRef<(HTMLCanvasElement | null)[]>([]);
  const [failed, setFailed] = useState(false);
  const { width, height } = deviceById(design.device).sizes[0];
  const previewWidth = Math.round((PREVIEW_HEIGHT * width) / height);

  useEffect(() => {
    let cancelled = false;
    assets()
      .then((loaded) => {
        if (cancelled) return;
        const scale = Math.min(2, window.devicePixelRatio || 1);
        design.slides.forEach((_, i) => {
          const target = canvases.current[i];
          if (!target) return;
          const source = renderSet(design, loaded, Math.round(previewWidth * scale), PREVIEW_HEIGHT * scale, i, i + 1);
          target.width = source.width;
          target.height = source.height;
          target.getContext("2d")?.drawImage(source, 0, 0);
        });
        setFailed(false);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [design, assets, previewWidth]);

  return (
    <>
      <div className="tool-row -m-1 p-1 pb-3">
        {design.slides.map((slide, i) => (
          <button
            key={i}
            type="button"
            aria-pressed={selected === i}
            aria-label={`Screen ${i + 1}${slide.title ? `: ${slide.title}` : ""}`}
            onClick={() => onSelect(i)}
            className={`flex-none overflow-hidden rounded-2xl bg-ink/5 transition-shadow ${
              selected === i ? "ring-3 ring-accent ring-offset-2 ring-offset-surface-overlay" : "ring-1 ring-ink/12 hover:ring-ink/35"
            }`}
          >
            <canvas
              ref={(node) => {
                canvases.current[i] = node;
              }}
              style={{ aspectRatio: `${width} / ${height}` }}
              className="block h-56 sm:h-110"
            />
          </button>
        ))}
      </div>
      {failed ? <Message>The device frame did not load. Check your connection and reload the page.</Message> : null}
    </>
  );
}
