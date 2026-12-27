import { useState } from "react";

import { Choice, ColorField, DropZone, Field, Message, StatusMark, useJob } from "~/components/tools/ui";
import { Button } from "~/components/ui/Button";
import {
  APPLE_SLOTS,
  GOOGLE_PHONE_RULES,
  acceptedSizes,
  appleSlotsFor,
  formatSize,
  googleVerdict,
  nearestAppleSize,
  type Size,
} from "~/config/store-sizes";
import { coverRect, createCanvas, formatBytes, loadFiles, opaqueBlob, readImageInfo, saveBlob, type ImageInfo, type LoadedImage } from "~/lib/tools/images";
import { useObjectUrls } from "~/lib/tools/use-object-urls";
import { createZip, type ZipFile } from "~/lib/tools/zip";

type CheckedFile = LoadedImage & { info: ImageInfo; width: number; height: number };
type Fit = "fill" | "fit" | "stretch";
type Verdict = { ok: boolean; text: string };

const APPLE_FORMATS: ImageInfo["format"][] = ["PNG", "JPEG"];

function appleResult(file: Pick<CheckedFile, "info" | "width" | "height">): Verdict {
  const slots = appleSlotsFor(file.width, file.height);
  const problems: string[] = [];
  if (!APPLE_FORMATS.includes(file.info.format)) problems.push(`Apple does not accept ${file.info.format === "unknown" ? "this format" : file.info.format}.`);
  if (file.info.alpha) problems.push("The file has an alpha channel, and Apple does not accept it.");
  if (!slots.length) {
    const near = nearestAppleSize(file.width, file.height);
    problems.push(`No display uses this size. The nearest size is ${formatSize(near.size)} (${near.slot.name}).`);
  }
  if (slots.length) problems.unshift(`${problems.length ? "The size is correct for" : "Ready for"} ${slots.map((slot) => slot.name).join(", ")}.`);
  return { ok: slots.length > 0 && problems.length === 1, text: problems.join(" ") };
}

function googleResult(file: Pick<CheckedFile, "info" | "width" | "height"> & { bytes: number }): Verdict {
  const { phone, tablet, promoted } = googleVerdict(file.width, file.height);
  const problems: string[] = [];
  // Tablets have a larger maximum size than phones.
  if (phone.length && tablet.length) problems.push(...phone);
  if (!APPLE_FORMATS.includes(file.info.format)) problems.push("Google Play accepts JPEG and 24-bit PNG files.");
  if (file.info.alpha) problems.push("The file has an alpha channel. Google Play asks for a 24-bit PNG with no alpha channel.");
  if (file.info.format === "PNG" && !file.info.rgb8) problems.push("Google Play asks for a 24-bit PNG. This file has a palette, only gray, or 16 bits for each color.");
  if (file.bytes > GOOGLE_PHONE_RULES.maxBytes) problems.push("The file is larger than 8 MB.");
  if (problems.length) return { ok: false, text: problems.join(" ") };
  if (phone.length) return { ok: true, text: `Ready as a tablet or Chromebook screenshot, but not for phones. ${phone.join(" ")}` };
  return {
    ok: true,
    text: promoted
      ? "Ready as a phone screenshot, and it has the recommended 16:9 shape."
      : "Ready as a phone screenshot. For recommendations in the store, Google asks for 1080 × 1920 or 1920 × 1080 px.",
  };
}

const TARGETS = APPLE_SLOTS.flatMap((slot) => acceptedSizes(slot).map((size) => ({ slot, size, id: `${slot.id}:${size.join("x")}` })));

export function SizeChecker() {
  const [files, setFiles] = useState<CheckedFile[]>([]);
  const [target, setTarget] = useState("auto");
  const [fit, setFit] = useState<Fit>("fill");
  const [fill, setFill] = useState("#ffffff");
  const [notice, setNotice] = useState<string | null>(null);
  const { busy, error, run } = useJob();

  useObjectUrls(files.map((file) => file.url));

  async function add(list: File[]) {
    const { loaded, problem } = await loadFiles(list);
    const checked = await Promise.all(
      loaded.map(async (item) => ({ ...item, info: await readImageInfo(item.file), width: item.image.naturalWidth, height: item.image.naturalHeight })),
    );
    setFiles((current) => [...current, ...checked]);
    setNotice(problem);
  }

  const targetSize = (file: CheckedFile): Size =>
    target === "keep"
      ? [file.width, file.height]
      : target === "auto"
      ? appleSlotsFor(file.width, file.height).length ? [file.width, file.height] : nearestAppleSize(file.width, file.height).size
      : target === "play"
        ? file.width > file.height ? [1920, 1080] : [1080, 1920]
        : TARGETS.find((item) => item.id === target)!.size;

  const fix = () =>
    run("Makes the files…", async (progress) => {
      const out: ZipFile[] = [];
      const names = new Set<string>();
      for (const file of files) {
        progress(`Makes file ${out.length + 1} of ${files.length}…`);
        const [width, height] = targetSize(file);
        const { canvas, ctx } = createCanvas(width, height);
        ctx.fillStyle = fill;
        ctx.fillRect(0, 0, width, height);
        const box =
          fit === "stretch"
            ? { x: 0, y: 0, width, height }
            : fit === "fill"
              ? coverRect(file.width, file.height, width, height)
              : (() => {
                  const scale = Math.min(width / file.width, height / file.height);
                  return { x: (width - file.width * scale) / 2, y: (height - file.height * scale) / 2, width: file.width * scale, height: file.height * scale };
                })();
        ctx.drawImage(file.image, box.x, box.y, box.width, box.height);
        const stem = file.name.replace(/\.[^.]+$/, "").replace(/[\\/:*?"<>|]+/g, "-");
        let name = `${stem}-${width}x${height}`;
        for (let i = 2; names.has(name); i += 1) name = `${stem}-${width}x${height}-${i}`;
        names.add(name);
        out.push({ name: `${name}.png`, data: await opaqueBlob(canvas) });
      }
      if (out.length === 1) saveBlob(out[0].data as Blob, out[0].name);
      else saveBlob(await createZip(out), "store-screenshots.zip");
    });

  return (
    <div className="space-y-6">
      <div className="soft-panel rounded-3xl p-5 sm:p-7">
        <DropZone multiple label="Drop your screenshots here" note="Or select files. PNG, JPEG or WebP." onFiles={add} />
        {notice ? <div className="mt-4"><Message>{notice}</Message></div> : null}
        {files.length ? (
          <>
            <ul className="mt-6 divide-y divide-border">
              {files.map((file) => <FileRow key={file.id} file={file} onRemove={() => setFiles((list) => list.filter((item) => item.id !== file.id))} />)}
            </ul>
            <div className="mt-6 grid gap-5 rounded-2xl bg-ink/[0.03] p-5 lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:items-end">
              <Field label="Change all files to">
                {(id) => (
                  <select id={id} className="tool-input" value={target} onChange={(event) => setTarget(event.target.value)}>
                    <option value="auto">The nearest App Store size for each file</option>
                    <option value="keep">The same size, with no alpha channel</option>
                    <option value="play">Google Play, 1080 × 1920 or 1920 × 1080</option>
                    {APPLE_SLOTS.map((slot) => (
                      <optgroup key={slot.id} label={slot.name}>
                        {TARGETS.filter((item) => item.slot === slot).map((item) => <option key={item.id} value={item.id}>{formatSize(item.size)}</option>)}
                      </optgroup>
                    ))}
                  </select>
                )}
              </Field>
              <Choice
                label="If the shape is different"
                options={[{ id: "fill", label: "Crop" }, { id: "fit", label: "Add a border" }, { id: "stretch", label: "Stretch" }]}
                value={fit}
                onChange={setFit}
              />
              <Button onClick={fix} disabled={busy !== null}>
                {busy ?? (files.length === 1 ? "Download the fixed file" : `Download ${files.length} fixed files`)}
              </Button>
              {fit === "fit" ? (
                <ColorField label="Border color" value={fill} onChange={setFill} />
              ) : null}
            </div>
            <p className="mt-3 text-sm text-ink/60">The new files are 24-bit PNG files with no alpha channel. Your original files do not change.</p>
            {error ? <div className="mt-4"><Message>{error}</Message></div> : null}
          </>
        ) : null}
      </div>
      <SizeLookup />
    </div>
  );
}

function FileRow({ file, onRemove }: { file: CheckedFile; onRemove: () => void }) {
  const apple = appleResult(file);
  const google = googleResult({ ...file, bytes: file.file.size });
  return (
    <li className="flex gap-4 py-4">
      <span className="tool-checker flex h-24 w-16 flex-none items-center justify-center overflow-hidden rounded-lg border border-border">
        <img src={file.url} alt="" className="max-h-full max-w-full" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <p className="min-w-0 break-words font-medium text-ink">{file.name}</p>
          <button type="button" onClick={onRemove} className="-my-1.5 min-h-10 flex-none rounded-lg px-2 text-sm text-ink/65 hover:text-ink">
            Remove<span className="sr-only"> {file.name}</span>
          </button>
        </div>
        <p className="text-sm text-ink/60 tabular-nums">
          {file.width} × {file.height} px · {file.info.format} · {formatBytes(file.file.size)}
        </p>
        <VerdictLine name="App Store" verdict={apple} />
        <VerdictLine name="Google Play" verdict={google} />
      </div>
    </li>
  );
}

function VerdictLine({ name, verdict }: { name: string; verdict: Verdict }) {
  return (
    <p className="mt-2 flex items-start gap-2.5 text-sm leading-6 text-ink/75">
      <StatusMark ok={verdict.ok} />
      <span><strong className="font-semibold text-ink">{name}{verdict.ok ? "" : ": not ready"}.</strong> {verdict.text}</span>
    </p>
  );
}

function SizeLookup() {
  const [width, setWidth] = useState("1320");
  const [height, setHeight] = useState("2868");
  const w = Number(width);
  const h = Number(height);
  const valid = Number.isInteger(w) && Number.isInteger(h) && w >= 16 && h >= 16 && w <= 20000 && h <= 20000;
  const info: ImageInfo = { format: "PNG", alpha: false, rgb8: true };

  return (
    <section className="soft-panel rounded-3xl p-5 sm:p-7" aria-label="Look up a size">
      <h2 className="font-display text-xl font-bold tracking-tight text-ink">Look up a size</h2>
      <div className="mt-4 grid max-w-md grid-cols-2 gap-4">
        <Field label="Width in pixels">
          {(id) => <input id={id} inputMode="numeric" maxLength={5} className="tool-input" value={width} onChange={(event) => setWidth(event.target.value.replace(/\D/g, ""))} />}
        </Field>
        <Field label="Height in pixels">
          {(id) => <input id={id} inputMode="numeric" maxLength={5} className="tool-input" value={height} onChange={(event) => setHeight(event.target.value.replace(/\D/g, ""))} />}
        </Field>
      </div>
      <div className="mt-3" aria-live="polite">
        {valid ? (
          <>
            <VerdictLine name="App Store" verdict={appleResult({ info, width: w, height: h })} />
            <VerdictLine name="Google Play" verdict={googleResult({ info, width: w, height: h, bytes: 0 })} />
          </>
        ) : (
          <p className="text-sm text-ink/60">Type a width and a height from 16 to 20,000 pixels.</p>
        )}
      </div>
    </section>
  );
}
