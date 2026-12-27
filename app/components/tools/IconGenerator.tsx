import { useEffect, useMemo, useRef, useState } from "react";

import { CheckField, Choice, ColorField, DropZone, Field, Message, useJob } from "~/components/tools/ui";
import { Button } from "~/components/ui/Button";
import { drawIcon, makeIconFiles, type IconDesign, type IconSet } from "~/lib/tools/app-icons";
import { createCanvas, loadFiles, readImageInfo, saveBlob, type LoadedImage } from "~/lib/tools/images";
import { createZip } from "~/lib/tools/zip";

const SETS: { id: Exclude<IconSet, "iosAll">; label: string; note: string }[] = [
  { id: "ios", label: "iPhone and iPad", note: "AppIcon.appiconset for Xcode" },
  { id: "android", label: "Android", note: "Adaptive, round and older icons in 5 densities" },
  { id: "play", label: "Google Play listing", note: "512 × 512 PNG" },
  { id: "web", label: "Web", note: "favicon.ico, apple-touch-icon and manifest" },
  { id: "expo", label: "Expo", note: "icon.png and adaptive-icon.png with the settings" },
];

// The color of the corner, so the area around an opaque picture is not visible.
function cornerColor(image: HTMLImageElement): string {
  const { ctx } = createCanvas(1, 1);
  ctx.drawImage(image, 0, 0, image.naturalWidth / 40, image.naturalHeight / 40, 0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function hasTransparentPixels(image: HTMLImageElement): boolean {
  const { ctx } = createCanvas(64, 64);
  ctx.drawImage(image, 0, 0, 64, 64);
  const { data } = ctx.getImageData(0, 0, 64, 64);
  for (let i = 3; i < data.length; i += 4) if (data[i] < 250) return true;
  return false;
}

export function IconGenerator() {
  const [picture, setPicture] = useState<LoadedImage | null>(null);
  const [text, setText] = useState("A");
  const [background, setBackground] = useState("#0f6f8f");
  const [color, setColor] = useState("#ffffff");
  const [scale, setScale] = useState(56);
  const [sets, setSets] = useState<ReadonlySet<IconSet>>(new Set(["ios", "android", "play"]));
  const [iosSizes, setIosSizes] = useState<"one" | "all">("one");
  const [notes, setNotes] = useState<string[]>([]);
  const { busy, error, setError, run } = useJob();

  const design: IconDesign = useMemo(
    () => ({ image: picture?.image ?? null, text: picture ? "" : text, background, color, scale: scale / 100 }),
    [picture, text, background, color, scale],
  );

  const url = picture?.url;
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  async function add(files: File[]) {
    const { loaded, problem } = await loadFiles(files.slice(0, 1));
    if (problem) return setError(problem);
    const [next] = loaded;
    const { naturalWidth: w, naturalHeight: h } = next.image;
    if (!w || !h) return setError("This SVG file has no width and height. Add them to the file or use a PNG file.");
    setError(null);
    const { format } = await readImageInfo(next.file);
    const transparent = hasTransparentPixels(next.image);
    const vector = format === "unknown";
    const messages: string[] = [];
    if (!vector && Math.max(w, h) < 1024) messages.push(`The picture is ${w} × ${h} px. For a sharp App Store icon, use a picture of 1024 × 1024 px or more.`);
    if (Math.abs(w / h - 1) > 0.02) messages.push("The picture is not square. The background color fills the rest.");
    if (transparent) messages.push("The picture has transparent parts. Select a background color, because an iOS icon must be opaque.");
    setPicture(next);
    setNotes(messages);
    setScale(transparent ? 70 : 100);
    if (!transparent) setBackground(cornerColor(next.image));
  }

  const toggle = (id: IconSet, on: boolean) =>
    setSets((current) => {
      const next = new Set(current);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });

  const download = () =>
    run("Makes the icons…", async () => {
      await document.fonts.load('700 100px "Familjen Grotesk Variable"', text || "A");
      const wanted = new Set(sets);
      if (sets.has("ios") && iosSizes === "all") wanted.add("iosAll");
      saveBlob(await createZip(await makeIconFiles(design, wanted)), "app-icons.zip");
    });

  return (
    <div className="soft-panel grid gap-8 rounded-3xl p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="space-y-5">
        <DropZone label={picture ? "Replace the picture" : "Drop your icon here"} note="PNG, JPEG, WebP or SVG. Best: 1024 × 1024 px or more." onFiles={add} />
        {picture ? (
          <div className="flex items-center gap-3">
            <p className="min-w-0 flex-1 truncate text-sm text-ink/75">{picture.name}</p>
            <Button variant="ghost" size="sm" onClick={() => { setPicture(null); setNotes([]); setScale(56); }}>Remove</Button>
          </div>
        ) : (
          <Field label="No picture yet? Use a letter or an emoji">
            {(id) => <input id={id} maxLength={8} className="tool-input" value={text} onChange={(event) => setText(event.target.value)} />}
          </Field>
        )}
        {notes.map((note) => <Message key={note} tone="info">{note}</Message>)}
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <ColorField label="Background" value={background} onChange={setBackground} />
          {picture ? null : <ColorField label="Letter" value={color} onChange={setColor} />}
        </div>
        <Field label="Size of the picture in the icon" hint={`${scale}%`}>
          {(id) => <input id={id} type="range" min={30} max={120} step={1} className="tool-range" value={scale} onChange={(event) => setScale(Number(event.target.value))} />}
        </Field>
        <fieldset>
          <legend className="text-sm font-medium text-ink/80">Files in the ZIP</legend>
          <div className="mt-1 grid gap-x-6 sm:grid-cols-2">
            {SETS.map((set) => <CheckField key={set.id} label={set.label} note={set.note} checked={sets.has(set.id)} onChange={(on) => toggle(set.id, on)} />)}
          </div>
        </fieldset>
        {sets.has("ios") ? (
          <Choice
            label="iPhone and iPad sizes"
            options={[{ id: "one", label: "One 1024 px file" }, { id: "all", label: "Each size" }]}
            value={iosSizes}
            onChange={setIosSizes}
          />
        ) : null}
        <Button className="w-full" onClick={download} disabled={busy !== null || sets.size === 0 || (!picture && !text.trim())}>
          {busy ?? "Download the icons"}
        </Button>
        {error ? <Message>{error}</Message> : null}
      </div>
      <Previews design={design} />
    </div>
  );
}

const MASKS = [
  { id: "ios", label: "iPhone and iPad", radius: "22.5%" },
  { id: "circle", label: "Android, circle", radius: "50%" },
  { id: "rounded", label: "Android, rounded", radius: "34%" },
  { id: "play", label: "Google Play", radius: "30%" },
] as const;

function Previews({ design }: { design: IconDesign }) {
  const [src, setSrc] = useState<string | null>(null);
  const pending = useRef(0);
  useEffect(() => {
    const ticket = ++pending.current;
    document.fonts.load('700 100px "Familjen Grotesk Variable"', design.text || "A").finally(() => {
      if (ticket === pending.current) setSrc(drawIcon(360, design).toDataURL());
    });
  }, [design]);

  const icon = (size: number, radius: string, label = "") =>
    src ? <img src={src} alt={label} width={size} height={size} style={{ borderRadius: radius, width: size, height: size }} /> : <span style={{ width: size, height: size, borderRadius: radius }} className="block bg-ink/8" />;

  return (
    <div className="space-y-5">
      <ul className="grid grid-cols-2 gap-4">
        {MASKS.map((mask) => (
          <li key={mask.id} className="flex flex-col items-center gap-3 rounded-2xl bg-ink/[0.03] px-3 py-6">
            {icon(112, mask.radius, `Icon preview: ${mask.label}`)}
            <span className="text-center text-sm text-ink/65">{mask.label}</span>
          </li>
        ))}
      </ul>
      {[["Light home screen", "#eef1f5", "#1c1c1e"], ["Dark home screen", "#0b0d12", "#f5f5f7"]].map(([label, back, front]) => (
        <div key={label} className="flex items-end justify-around rounded-2xl border border-border px-4 py-5" style={{ background: back, color: front }}>
          {[60, 40, 29, 20].map((size) => (
            <span key={size} className="flex flex-col items-center gap-2 text-xs">
              {icon(size, "22.5%")}
              {size} pt
            </span>
          ))}
          <span className="sr-only">{label}</span>
        </div>
      ))}
    </div>
  );
}
