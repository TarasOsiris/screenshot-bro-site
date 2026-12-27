import { useState, type CSSProperties } from "react";

import { AppPicker } from "~/components/tools/AppPicker";
import { CheckField, Choice, CopyButton, DropZone, Field, Message, useJob } from "~/components/tools/ui";
import { Button } from "~/components/ui/Button";
import { asCountry, lookupApp, type CountryId, type StoreApp } from "~/lib/tools/app-store-api";
import { appleImage } from "~/lib/store-gallery";
import { canvasBlob, createCanvas, fileSlug, loadFiles, loadImage, saveBlob } from "~/lib/tools/images";
import { asNumber, asOption, asText, shareUrl } from "~/lib/tools/share-state";
import { useObjectUrls } from "~/lib/tools/use-object-urls";
import { useSharedState } from "~/lib/tools/use-shared-state";

const VIEWS = [
  { id: "ios-search", label: "App Store search" },
  { id: "ios-page", label: "App Store page" },
  { id: "play-search", label: "Google Play search" },
  { id: "play-page", label: "Google Play page" },
] as const;
type View = (typeof VIEWS)[number]["id"];

type Listing = {
  name: string;
  subtitle: string;
  short: string;
  developer: string;
  category: string;
  rating: number;
  ratings: number;
  description: string;
};
const LIMITS = { name: 30, subtitle: 30, short: 80 } as const;

const SAMPLE: Listing = {
  name: "Your App: Main Keyword",
  subtitle: "Say what it does in 30 letters",
  short: "Tell people in 80 characters why they need your app on their phone today.",
  developer: "Your Company",
  category: "Productivity",
  rating: 4.7,
  ratings: 1200,
  description: "The first lines of the description are visible before the person selects “more”. Put the main benefit here and leave the details for later.",
};

type Live = { id: string; country: CountryId };

const compactCount = (value: number) => new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(value);

export function ListingPreview() {
  const [listing, setListing] = useState(SAMPLE);
  const [view, setView] = useState<View>("ios-search");
  const [dark, setDark] = useState(false);
  const [icon, setIcon] = useState<string | null>(null);
  const [shots, setShots] = useState<string[]>([]);
  const [live, setLive] = useState<Live | null>(null);
  const [country, setCountry] = useState<CountryId>("us");
  const [notice, setNotice] = useState<string | null>(null);
  const { busy, error, run } = useJob();
  const patch = (value: Partial<Listing>) => setListing((current) => ({ ...current, ...value }));

  useObjectUrls([icon, ...shots]);

  function usePictures(app: StoreApp, store: CountryId) {
    setIcon(appleImage(app.icon, 256, 256, "png"));
    setShots(app.shots.map((path) => appleImage(path, 600, 900, "jpg")));
    setLive({ id: app.id, country: store });
  }

  function useApp(app: StoreApp, store: CountryId) {
    usePictures(app, store);
    patch({
      name: app.name,
      subtitle: "",
      short: "",
      developer: app.seller,
      category: app.genre,
      rating: Math.round(app.rating * 10) / 10,
      ratings: app.ratings,
      description: app.description.slice(0, 400),
    });
    setNotice("Apple's public data has no subtitle. Type it in the field to see the full result.");
  }

  useSharedState((state) => {
    setListing({
      name: asText(state.name, SAMPLE.name, 60),
      subtitle: asText(state.subtitle, "", 60),
      short: asText(state.short, "", 120),
      developer: asText(state.developer, SAMPLE.developer, 80),
      category: asText(state.category, SAMPLE.category, 40),
      rating: asNumber(state.rating, SAMPLE.rating, 0, 5),
      ratings: asNumber(state.ratings, SAMPLE.ratings, 0, 1e9),
      description: asText(state.description, SAMPLE.description, 400),
    });
    setView(asOption(state.view, VIEWS.map((item) => item.id), "ios-search"));
    setDark(state.dark === true);
    // The pictures of the last app do not belong to this text.
    setIcon(null);
    setShots([]);
    setLive(null);
    const app = state.app as { id?: unknown; country?: unknown } | undefined;
    if (app && typeof app.id === "string" && /^\d{6,12}$/.test(app.id)) {
      const id = app.id;
      const store = asCountry(typeof app.country === "string" ? app.country : "us");
      setCountry(store);
      run(
        "Gets the pictures…",
        async (_, isCurrent) => {
          const found = await lookupApp(id, store);
          if (isCurrent()) usePictures(found, store);
        },
        true,
      );
    }
  });

  async function addPictures(files: File[], kind: "icon" | "shots") {
    const { loaded, problem } = await loadFiles(files.slice(0, 10));
    if (loaded.length) {
      if (kind === "icon") setIcon(loaded[0].url);
      else setShots(loaded.map((item) => item.url));
      setLive(null);
    }
    setNotice(problem);
  }

  const over = (Object.keys(LIMITS) as (keyof typeof LIMITS)[]).filter((key) => listing[key].length > LIMITS[key]);
  const props: PhoneProps = { listing, icon, shots };

  return (
    <div className="space-y-6">
      <div className="soft-panel rounded-3xl p-5 sm:p-7">
        <AppPicker country={country} onCountry={setCountry} onPick={useApp} disabled={busy !== null} label="Start with a live app (optional)" button="Load the app" />
      </div>
      <div className="soft-panel grid grid-cols-[minmax(0,1fr)] gap-8 rounded-3xl p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_25rem]">
        <div className="min-w-0 space-y-5">
          <Field label="App name" hint={<Counter length={listing.name.length} limit={LIMITS.name} />}>
            {(id) => <input id={id} maxLength={60} dir="auto" className="tool-input" value={listing.name} onChange={(event) => patch({ name: event.target.value })} />}
          </Field>
          <Field label="Subtitle, App Store" hint={<Counter length={listing.subtitle.length} limit={LIMITS.subtitle} />}>
            {(id) => <input id={id} maxLength={60} dir="auto" className="tool-input" value={listing.subtitle} onChange={(event) => patch({ subtitle: event.target.value })} />}
          </Field>
          <Field label="Short description, Google Play" hint={<Counter length={listing.short.length} limit={LIMITS.short} />}>
            {(id) => <textarea id={id} rows={2} maxLength={120} dir="auto" className="tool-input" value={listing.short} onChange={(event) => patch({ short: event.target.value })} />}
          </Field>
          <Field label="Start of the App Store description">
            {(id) => <textarea id={id} rows={3} maxLength={400} dir="auto" className="tool-input" value={listing.description} onChange={(event) => patch({ description: event.target.value })} />}
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Developer">
              {(id) => <input id={id} maxLength={80} className="tool-input" value={listing.developer} onChange={(event) => patch({ developer: event.target.value })} />}
            </Field>
            <Field label="Category">
              {(id) => <input id={id} maxLength={40} className="tool-input" value={listing.category} onChange={(event) => patch({ category: event.target.value })} />}
            </Field>
          </div>
          {over.length ? (
            <Message tone="info">
              {over.map((key) => ({ name: "The app name", subtitle: "The subtitle", short: "The short description" })[key]).join(" and ")} {over.length > 1 ? "are" : "is"} too long for the store. The limit is in the counter.
            </Message>
          ) : null}
          <div className="grid gap-3 sm:grid-cols-2">
            <DropZone compact label={icon ? "Replace the icon" : "Add the app icon"} note="Square, 512 px or more" onFiles={(files) => addPictures(files, "icon")} />
            <DropZone compact multiple label={shots.length ? "Replace the screenshots" : "Add screenshots"} note="Up to 10 files, in order" onFiles={(files) => addPictures(files, "shots")} />
          </div>
          {notice ? <Message tone="info">{notice}</Message> : null}
          <div className="flex flex-wrap gap-2">
            <CopyButton label="Copy link to this preview" text={() => shareUrl({ ...listing, view, dark, ...(live ? { app: live } : {}) })} />
            <Button variant="secondary" size="sm" disabled={busy !== null} onClick={() => run("Makes the picture…", () => savePicture(props, dark))}>
              {busy ?? "Save the App Store result"}
            </Button>
          </div>
          <p className="text-xs leading-relaxed text-ink/60">
            The link holds the text. It shows the pictures only if you loaded a live app, because your own files stay on this computer.
          </p>
          {error ? <Message>{error}</Message> : null}
        </div>

        <div className="order-first min-w-0 space-y-4 lg:order-none">
          <Choice label="Preview" hideLabel options={VIEWS} value={view} onChange={setView} />
          <CheckField label="Dark mode" checked={dark} onChange={setDark} />
          <div
            className="mx-auto w-full max-w-[24.375rem] overflow-hidden rounded-[2rem] border border-ink/20 text-start shadow-[var(--shadow-panel)]"
            style={{ ...(view.startsWith("ios") ? iosColors(dark) : playColors(dark)), background: "var(--p-bg)", color: "var(--p-text)" } as CSSProperties}
          >
            {view === "ios-search" ? <IosSearch {...props} /> : view === "ios-page" ? <IosPage {...props} /> : view === "play-search" ? <PlaySearch {...props} /> : <PlayPage {...props} />}
          </div>
          <p className="text-center text-xs text-ink/60">This is an approximation. The real layout changes with the device and the store version.</p>
        </div>
      </div>
    </div>
  );
}

const Counter = ({ length, limit }: { length: number; limit: number }) => (
  <span className={length > limit ? "font-semibold text-rose" : ""}>
    {length}/{limit}{length > limit ? ", too long" : ""}
  </span>
);

const iosColors = (dark: boolean) =>
  dark
    ? { "--p-bg": "#000000", "--p-text": "#ffffff", "--p-sub": "#98989f", "--p-line": "#2c2c2e", "--p-fill": "#1c1c1e", "--p-tint": "#3b9dff", "--p-button": "#2c2c2e", fontFamily: SYSTEM }
    : { "--p-bg": "#ffffff", "--p-text": "#000000", "--p-sub": "#6e6e73", "--p-line": "#e2e2e6", "--p-fill": "#f2f2f7", "--p-tint": "#0066d6", "--p-button": "#eeeef0", fontFamily: SYSTEM };
const playColors = (dark: boolean) =>
  dark
    ? { "--p-bg": "#131314", "--p-text": "#e3e3e3", "--p-sub": "#a5a8ab", "--p-line": "#3c4043", "--p-fill": "#282a2c", "--p-tint": "#a8c7fa", "--p-on-tint": "#062e6f", fontFamily: SYSTEM_PLAY }
    : { "--p-bg": "#ffffff", "--p-text": "#1f1f1f", "--p-sub": "#5e5e5e", "--p-line": "#dadce0", "--p-fill": "#f0f4f9", "--p-tint": "#0b57d0", "--p-on-tint": "#ffffff", fontFamily: SYSTEM_PLAY };
const SYSTEM = '-apple-system, "SF Pro Text", system-ui, "Segoe UI", Roboto, sans-serif';
const SYSTEM_PLAY = 'Roboto, "Google Sans Text", system-ui, sans-serif';

type PhoneProps = { listing: Listing; icon: string | null; shots: string[] };

const sub = { color: "var(--p-sub)" };

function Icon({ src, size, radius }: { src: string | null; size: number; radius: number }) {
  const box = { width: size, height: size, borderRadius: radius };
  return src ? (
    <img src={src} alt="" className="flex-none object-cover" style={{ ...box, boxShadow: "inset 0 0 0 1px var(--p-line)" }} />
  ) : (
    <span aria-hidden="true" className="flex flex-none items-center justify-center text-xs" style={{ ...box, background: "var(--p-fill)", color: "var(--p-sub)" }}>Icon</span>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <span aria-label={`${value} of 5 stars`} role="img" className="relative inline-block text-[13px] leading-none tracking-[1px]" style={{ color: "var(--p-line)" }}>
      ★★★★★
      <span className="absolute inset-y-0 start-0 overflow-hidden" style={{ width: `${(value / 5) * 100}%`, color: "var(--p-sub)" }}>★★★★★</span>
    </span>
  );
}

// `count` places that are always visible, so an empty set shows its layout.
function Shots({ shots, count, className, radius }: { shots: string[]; count: number; className: string; radius: number }) {
  const places: (string | null)[] = shots.length ? shots.slice(0, count) : Array.from({ length: Math.min(count, 3) }, () => null);
  return places.map((src, i) =>
    src ? (
      <img key={i} src={src} alt={`Screenshot ${i + 1}`} className={`${className} object-cover`} style={{ borderRadius: radius, background: "var(--p-fill)" }} />
    ) : (
      <span key={i} className={`${className} flex items-center justify-center text-xs`} style={{ borderRadius: radius, background: "var(--p-fill)", color: "var(--p-sub)" }}>{i + 1}</span>
    ),
  );
}

const Get = () => (
  <span className="flex-none rounded-full px-5 py-1.5 text-[15px] font-bold" style={{ background: "var(--p-button)", color: "var(--p-tint)" }}>GET</span>
);

function SearchBar({ text }: { text: string }) {
  return (
    <div className="mb-5 truncate rounded-full px-4 py-2.5 text-[15px]" style={{ background: "var(--p-fill)", color: "var(--p-sub)" }}>
      {text}
    </div>
  );
}

function IosSearch({ listing, icon, shots }: PhoneProps) {
  return (
    <div className="p-5">
      <SearchBar text={listing.category.toLowerCase()} />
      <div className="flex items-center gap-3">
        <Icon src={icon} size={64} radius={14} />
        <div className="min-w-0 flex-1">
          <p dir="auto" className="truncate text-[16px] font-semibold leading-tight">{listing.name}</p>
          <p dir="auto" className="mt-0.5 truncate text-[13px]" style={sub}>{listing.subtitle || listing.category}</p>
          {listing.ratings ? <p className="mt-1 flex items-center gap-1.5 text-[12px]" style={sub}><Stars value={listing.rating} />{compactCount(listing.ratings)}</p> : null}
        </div>
        <Get />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <Shots shots={shots} count={3} radius={12} className="aspect-[9/19.5] w-full" />
      </div>
      <NextResult />
    </div>
  );
}

// The top of a different result, so the preview shows where the entry ends.
const NextResult = () => (
  <div aria-hidden="true" className="mt-6 flex items-center gap-3 border-t pt-5" style={{ borderColor: "var(--p-line)" }}>
    <span className="h-16 w-16 flex-none rounded-[14px]" style={{ background: "var(--p-fill)" }} />
    <span className="flex-1 space-y-2">
      <span className="block h-3 w-3/5 rounded-full" style={{ background: "var(--p-fill)" }} />
      <span className="block h-2.5 w-2/5 rounded-full" style={{ background: "var(--p-fill)" }} />
    </span>
  </div>
);

function IosPage({ listing, icon, shots }: PhoneProps) {
  return (
    <div className="py-6">
      <div className="flex gap-4 px-5">
        <Icon src={icon} size={112} radius={25} />
        <div className="flex min-w-0 flex-1 flex-col">
          <p dir="auto" className="line-clamp-2 text-[21px] font-bold leading-tight">{listing.name}</p>
          <p dir="auto" className="mt-0.5 line-clamp-2 text-[14px] leading-snug" style={sub}>{listing.subtitle}</p>
          <div className="mt-auto pt-2"><span className="rounded-full px-5 py-1.5 text-[15px] font-bold text-white" style={{ background: "#0066d6" }}>GET</span></div>
        </div>
      </div>
      <div className="mx-5 mt-5 grid grid-cols-3 border-y py-3 text-center text-[11px]" style={{ borderColor: "var(--p-line)", ...sub }}>
        <span>{compactCount(listing.ratings)} RATINGS<b className="mt-1 block text-[19px]">{listing.ratings ? listing.rating : "–"}</b></span>
        <span className="border-x" style={{ borderColor: "var(--p-line)" }}>CATEGORY<b className="mt-1 block truncate px-1 text-[14px] leading-7">{listing.category}</b></span>
        <span>DEVELOPER<b className="mt-1 block truncate px-1 text-[14px] leading-7">{listing.developer}</b></span>
      </div>
      <div className="tool-row mt-5 px-5" tabIndex={0} role="group" aria-label="Screenshots in the preview">
        <Shots shots={shots} count={10} radius={20} className="aspect-[9/19.5] h-[26rem] w-auto flex-none" />
      </div>
      <p dir="auto" className="mx-5 mt-5 line-clamp-3 whitespace-pre-line text-[14px] leading-snug">{listing.description}</p>
      <p className="mx-5 mt-1 text-end text-[14px]" style={{ color: "var(--p-tint)" }}>more</p>
    </div>
  );
}

function PlaySearch({ listing, icon, shots }: PhoneProps) {
  return (
    <div className="p-5">
      <SearchBar text={listing.category.toLowerCase()} />
      <div className="flex items-start gap-4">
        <Icon src={icon} size={56} radius={12} />
        <div className="min-w-0 flex-1">
          <p dir="auto" className="line-clamp-2 text-[16px] leading-tight">{listing.name}</p>
          <p dir="auto" className="mt-0.5 truncate text-[13px]" style={sub}>{listing.developer} · {listing.category}</p>
          {listing.ratings ? <p className="mt-0.5 text-[13px]" style={sub}>{listing.rating} ★</p> : null}
        </div>
      </div>
      <div className="tool-row mt-4" tabIndex={0} role="group" aria-label="Screenshots in the preview">
        <Shots shots={shots} count={8} radius={10} className="aspect-[9/16] h-48 w-auto flex-none" />
      </div>
      <NextResult />
    </div>
  );
}

function PlayPage({ listing, icon, shots }: PhoneProps) {
  return (
    <div className="p-5">
      <div className="flex gap-4">
        <Icon src={icon} size={76} radius={17} />
        <div className="min-w-0 flex-1">
          <p dir="auto" className="text-[23px] font-medium leading-tight">{listing.name}</p>
          <p className="mt-1 truncate text-[14px] font-medium" style={{ color: "var(--p-tint)" }}>{listing.developer}</p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 text-center text-[12px]" style={sub}>
        <span><b className="block text-[15px] font-medium" style={{ color: "var(--p-text)" }}>{listing.ratings ? listing.rating : "–"} ★</b>{compactCount(listing.ratings)} reviews</span>
        <span className="border-s" style={{ borderColor: "var(--p-line)" }}><b className="block truncate text-[15px] font-medium" style={{ color: "var(--p-text)" }}>{listing.category}</b>Category</span>
      </div>
      <p className="mt-5 rounded-full py-2.5 text-center text-[15px] font-medium" style={{ background: "var(--p-tint)", color: "var(--p-on-tint)" }}>Install</p>
      <div className="tool-row mt-5" tabIndex={0} role="group" aria-label="Screenshots in the preview">
        <Shots shots={shots} count={8} radius={12} className="aspect-[9/16] h-64 w-auto flex-none" />
      </div>
      <p className="mt-5 text-[17px] font-medium">About this app</p>
      <p dir="auto" className="mt-1.5 text-[14px] leading-snug" style={sub}>{listing.short || "Your short description is here."}</p>
    </div>
  );
}

// The App Store search result as a picture for a chat, at double size.
async function savePicture({ listing, icon, shots }: PhoneProps, dark: boolean) {
  const external = (src: string) => loadImage(src, src.startsWith("blob:") ? undefined : "anonymous");
  const [iconImage, ...shotImages] = await Promise.all([icon ? external(icon) : null, ...shots.slice(0, 3).map(external)]);
  const colors = iosColors(dark);
  const { canvas, ctx } = createCanvas(840, 777);
  const cover = (image: HTMLImageElement | null, x: number, y: number, w: number, h: number, radius: number) => {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.clip();
    ctx.fillStyle = colors["--p-fill"];
    ctx.fillRect(x, y, w, h);
    if (image) {
      const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight);
      ctx.drawImage(image, x + (w - image.naturalWidth * scale) / 2, y + (h - image.naturalHeight * scale) / 2, image.naturalWidth * scale, image.naturalHeight * scale);
    }
    ctx.restore();
  };
  const line = (text: string, x: number, y: number, size: number, weight: number, color: string, width: number) => {
    ctx.font = `${weight} ${size}px ${SYSTEM}`;
    ctx.fillStyle = color;
    let out = text;
    while (out.length > 1 && ctx.measureText(out).width > width) out = `${out.slice(0, -2)}…`;
    ctx.fillText(out, x, y);
  };
  ctx.fillStyle = colors["--p-bg"];
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  cover(iconImage, 40, 40, 128, 128, 29);
  line(listing.name, 192, 82, 33, 600, colors["--p-text"], 440);
  line(listing.subtitle || listing.category, 192, 120, 27, 400, colors["--p-sub"], 440);
  if (listing.ratings) line(`★ ${listing.rating}  (${compactCount(listing.ratings)})`, 192, 158, 24, 400, colors["--p-sub"], 440);
  ctx.fillStyle = colors["--p-button"];
  ctx.beginPath();
  ctx.roundRect(662, 74, 138, 60, 30);
  ctx.fill();
  ctx.textAlign = "center";
  line("GET", 731, 115, 30, 700, colors["--p-tint"], 130);
  ctx.textAlign = "left";
  for (let i = 0; i < 3; i += 1) cover(shotImages[i] ?? null, 40 + i * 258, 208, 244, 529, 26);
  saveBlob(await canvasBlob(canvas, "image/png"), `${fileSlug(listing.name, "app")}-search-result.png`);
}
