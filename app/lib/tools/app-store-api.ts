// Apple's public lookup API, called from the visitor's browser. No key, and the
// site's server is not involved.
export type StoreApp = {
  id: string;
  name: string;
  seller: string;
  url: string;
  // Paths on Apple's image server (see appleImage).
  icon: string;
  shots: string[];
  ipadShots: string[];
  universal: boolean;
  genre: string;
  languages: number;
  rating: number;
  ratings: number;
  description: string;
};

export const COUNTRIES = [
  { id: "us", label: "United States" },
  { id: "gb", label: "United Kingdom" },
  { id: "au", label: "Australia" },
  { id: "br", label: "Brazil" },
  { id: "ca", label: "Canada" },
  { id: "fr", label: "France" },
  { id: "de", label: "Germany" },
  { id: "in", label: "India" },
  { id: "it", label: "Italy" },
  { id: "jp", label: "Japan" },
  { id: "mx", label: "Mexico" },
  { id: "nl", label: "Netherlands" },
  { id: "pl", label: "Poland" },
  { id: "kr", label: "South Korea" },
  { id: "es", label: "Spain" },
  { id: "tr", label: "Türkiye" },
  { id: "ua", label: "Ukraine" },
] as const;
export type CountryId = (typeof COUNTRIES)[number]["id"];
export const asCountry = (value: string | null | undefined): CountryId => COUNTRIES.find((item) => item.id === value)?.id ?? "us";

const imagePath = (url: string) => url.replace(/^.*\/image\/thumb\//, "").replace(/\/[^/]+$/, "");
const list = (value: unknown) => (Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : []);
const text = (value: unknown) => (typeof value === "string" ? value : "");
const number = (value: unknown) => (typeof value === "number" ? value : 0);

function read(raw: Record<string, unknown>): StoreApp {
  const url = text(raw.trackViewUrl).replace(/\?.*$/, "");
  return {
    id: String(raw.trackId),
    name: text(raw.trackName),
    seller: text(raw.artistName),
    url: url.startsWith("https://apps.apple.com/") ? url : "https://apps.apple.com/",
    icon: imagePath(text(raw.artworkUrl512)),
    shots: list(raw.screenshotUrls).map(imagePath),
    ipadShots: list(raw.ipadScreenshotUrls).map(imagePath),
    universal: list(raw.features).includes("iosUniversal"),
    genre: text(raw.primaryGenreName),
    languages: list(raw.languageCodesISO2A).length,
    rating: number(raw.averageUserRating),
    ratings: number(raw.userRatingCount),
    description: text(raw.description),
  };
}

async function call(path: string): Promise<Record<string, unknown>[]> {
  let response: Response;
  try {
    response = await fetch(`https://itunes.apple.com/${path}`);
  } catch {
    throw new Error("The browser cannot connect to the App Store. Check your connection, or allow requests to itunes.apple.com.");
  }
  if (response.status === 403 || response.status === 429)
    throw new Error("The App Store has a limit on requests for each minute. Wait one minute and try again.");
  if (!response.ok) throw new Error("The App Store did not answer. Try again.");
  const body = (await response.json()) as { results?: Record<string, unknown>[] };
  return (body.results ?? []).filter((item) => item.trackId && item.artworkUrl512);
}

// The numeric id from an App Store link, or from the id itself.
export function parseAppId(input: string): string | null {
  return input.match(/\bid(\d{6,12})\b/)?.[1] ?? input.trim().match(/^\d{6,12}$/)?.[0] ?? null;
}

// The country in an App Store link, for example "de" in apps.apple.com/de/app/…
export const parseCountry = (input: string): CountryId | null => {
  const code = input.match(/apps\.apple\.com\/([a-z]{2})\//)?.[1];
  return COUNTRIES.find((item) => item.id === code)?.id ?? null;
};

export async function lookupApp(id: string, country: CountryId): Promise<StoreApp> {
  const [app] = await call(`lookup?id=${encodeURIComponent(id)}&country=${country}&entity=software`);
  if (!app) throw new Error("There is no app with this ID in the selected store. Select a different country or check the link.");
  // Mac apps come from the same lookup, with Mac pictures.
  if (app.kind !== "software") throw new Error("This is a Mac app. This tool is for iPhone and iPad apps.");
  return read(app);
}

export const searchApps = async (term: string, country: CountryId) =>
  (await call(`search?term=${encodeURIComponent(term)}&country=${country}&entity=software&limit=6`)).map(read);
