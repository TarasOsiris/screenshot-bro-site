// Every screenshot and listing picture size that the two stores accept, in one
// place. The size checker, the generator, /data/store-screenshot-sizes.json and
// the embeddable table all read this file. Update SIZES_VERIFIED only after you
// read both source pages again.
export const SIZES_VERIFIED = "2026-12-30";
export const APPLE_SIZES_URL =
  "https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications";
export const APPLE_ASSETS_URL =
  "https://developer.apple.com/help/app-store-connect/reference/app-information/creative-assets-specifications";
export const GOOGLE_ASSETS_URL = "https://support.google.com/googleplay/android-developer/answer/9866151";

export type Store = "apple" | "google";
export type Size = readonly [width: number, height: number];

export type SizeSlot = {
  id: string;
  platform: "iPhone" | "iPad" | "Mac" | "Apple Watch" | "Apple TV" | "Apple Vision Pro";
  name: string;
  devices: string;
  // Portrait sizes when `rotates` is true: the store also accepts each one turned
  // by 90 degrees.
  sizes: readonly Size[];
  rotates: boolean;
  requirement?: string;
};

export const APPLE_SLOTS: readonly SizeSlot[] = [
  { id: "iphone-duo-inner", platform: "iPhone", name: "iPhone Duo, inner display", devices: "iPhone Duo (open)", sizes: [[2007, 2853]], rotates: true, requirement: "Required from April 2027 for apps that use the iOS 27.1 SDK or later" },
  { id: "iphone-duo-outer", platform: "iPhone", name: "iPhone Duo, outer display", devices: "iPhone Duo (closed)", sizes: [[1398, 2034]], rotates: true, requirement: "Required from April 2027 for apps that use the iOS 27.1 SDK or later" },
  { id: "iphone-69", platform: "iPhone", name: "iPhone 6.9-inch", devices: "iPhone Air, 18 / 17 / 16 / 15 / 14 Pro Max, 16 Plus, 15 Plus", sizes: [[1320, 2868], [1290, 2796], [1260, 2736]], rotates: true, requirement: "Provide this size or the 6.5-inch size" },
  { id: "iphone-65", platform: "iPhone", name: "iPhone 6.5-inch", devices: "iPhone 14 Plus, 13 / 12 / 11 Pro Max, 11, XS Max, XR", sizes: [[1284, 2778], [1242, 2688]], rotates: true, requirement: "Required if you do not provide the 6.9-inch size" },
  { id: "iphone-63", platform: "iPhone", name: "iPhone 6.3-inch", devices: "iPhone 18 / 17 / 16 / 15 / 14 Pro, 17, 16, 15", sizes: [[1206, 2622], [1179, 2556]], rotates: true, requirement: "Apple lists this display as required. If you do not provide it, Apple uses scaled 6.5-inch screenshots" },
  { id: "iphone-61", platform: "iPhone", name: "iPhone 6.1-inch", devices: "iPhone 17e, 16e, 14, 13 Pro, 13, 13 mini, 12 Pro, 12, 12 mini, 11 Pro, XS, X", sizes: [[1170, 2532], [1125, 2436], [1080, 2340]], rotates: true },
  { id: "iphone-55", platform: "iPhone", name: "iPhone 5.5-inch", devices: "iPhone 8 Plus, 7 Plus, 6s Plus, 6 Plus", sizes: [[1242, 2208]], rotates: true },
  { id: "iphone-47", platform: "iPhone", name: "iPhone 4.7-inch", devices: "iPhone SE (2nd and 3rd generation), 8, 7, 6s, 6", sizes: [[750, 1334]], rotates: true },
  { id: "iphone-40", platform: "iPhone", name: "iPhone 4-inch", devices: "iPhone SE (1st generation), 5s, 5c, 5", sizes: [[640, 1136], [640, 1096], [1136, 640], [1136, 600]], rotates: false },
  { id: "iphone-35", platform: "iPhone", name: "iPhone 3.5-inch", devices: "iPhone 4s, 4", sizes: [[640, 960], [640, 920], [960, 640], [960, 600]], rotates: false },
  { id: "ipad-13", platform: "iPad", name: "iPad 13-inch", devices: "iPad Pro (M5, M4, 6th to 3rd and 1st generation), iPad Air (M4, M3, M2)", sizes: [[2064, 2752], [2048, 2732]], rotates: true, requirement: "Required if the app runs on iPad" },
  { id: "ipad-11", platform: "iPad", name: "iPad 11-inch", devices: "iPad Pro 11-inch, iPad Air 11-inch, iPad (A16, 10th generation), iPad mini (A20 Pro, A17 Pro, 6th generation)", sizes: [[1668, 2420], [1668, 2388], [1640, 2360], [1512, 2316], [1488, 2266]], rotates: true },
  { id: "ipad-105", platform: "iPad", name: "iPad 10.5-inch", devices: "iPad Pro 10.5-inch, iPad Air (3rd generation), iPad (9th to 7th generation)", sizes: [[1668, 2224]], rotates: true },
  { id: "ipad-97", platform: "iPad", name: "iPad 9.7-inch", devices: "iPad Pro 9.7-inch, iPad Air 2, iPad (6th to 3rd generation), iPad mini (5th generation, 4 to 2)", sizes: [[1536, 2048], [1536, 2008], [768, 1024], [768, 1004], [2048, 1536], [2048, 1496], [1024, 768], [1024, 748]], rotates: false },
  { id: "mac", platform: "Mac", name: "Mac", devices: "All Mac computers", sizes: [[2880, 1800], [2560, 1600], [1440, 900], [1280, 800]], rotates: false, requirement: "Required for Mac apps" },
  { id: "watch-ultra-3", platform: "Apple Watch", name: "Apple Watch Ultra 4, Ultra 3", devices: "Apple Watch Ultra 4, Ultra 3", sizes: [[422, 514]], rotates: false, requirement: "One Apple Watch size is required for watch apps" },
  { id: "watch-ultra", platform: "Apple Watch", name: "Apple Watch Ultra 2, Ultra", devices: "Apple Watch Ultra 2, Ultra", sizes: [[410, 502]], rotates: false },
  { id: "watch-10", platform: "Apple Watch", name: "Apple Watch Series 12 to 10", devices: "Apple Watch Series 12, 11, 10", sizes: [[416, 496]], rotates: false },
  { id: "watch-7", platform: "Apple Watch", name: "Apple Watch Series 9 to 7", devices: "Apple Watch Series 9, 8, 7", sizes: [[396, 484]], rotates: false },
  { id: "watch-4", platform: "Apple Watch", name: "Apple Watch Series 6 to 4, SE", devices: "Apple Watch Series 6, 5, 4, SE 3, SE 2, SE", sizes: [[368, 448]], rotates: false },
  { id: "watch-3", platform: "Apple Watch", name: "Apple Watch Series 3 to 1", devices: "Apple Watch Series 3, 2, 1", sizes: [[312, 390]], rotates: false },
  { id: "tv", platform: "Apple TV", name: "Apple TV", devices: "Apple TV", sizes: [[3840, 2160], [1920, 1080]], rotates: false, requirement: "Required for Apple TV apps" },
  { id: "vision", platform: "Apple Vision Pro", name: "Apple Vision Pro", devices: "Apple Vision Pro", sizes: [[3840, 2160]], rotates: false, requirement: "Required for Apple Vision Pro apps" },
];

export const APPLE_PLATFORMS = ["iPhone", "iPad", "Mac", "Apple Watch", "Apple TV", "Apple Vision Pro"] as const;

// Listing pictures with one fixed size (not screenshots).
export const LISTING_ASSETS = [
  { id: "play-feature-graphic", store: "google", name: "Google Play feature graphic", size: [1024, 500], format: "JPEG or 24-bit PNG, no alpha channel" },
  { id: "play-icon", store: "google", name: "Google Play app icon", size: [512, 512], format: "32-bit PNG, maximum 1024 KB" },
  { id: "app-store-icon", store: "apple", name: "App Store app icon", size: [1024, 1024], format: "Square and opaque for iOS and iPadOS" },
  { id: "product-page-header", store: "apple", name: "App Store product page header, 21:9", size: [3840, 1646], format: "PNG, no alpha channel" },
  { id: "search-results", store: "apple", name: "App Store search results asset, 3:2", size: [3840, 2560], format: "JPEG or PNG, no alpha channel (from 1920 × 1280)" },
  { id: "universal-asset", store: "apple", name: "App Store header and search asset, 16:9", size: [5244, 2950], format: "PNG, no alpha channel" },
] as const satisfies readonly { id: string; store: Store; name: string; size: Size; format: string }[];

// Google Play has ranges, not fixed sizes.
export const GOOGLE_PHONE_RULES = {
  minSide: 320,
  maxSide: 3840,
  maxRatio: 2.3,
  maxBytes: 8 * 1024 * 1024,
  minCount: 2,
  maxCount: 8,
} as const;
export const GOOGLE_TABLET_RULES = { minSide: 1080, maxSide: 7680, maxBytes: 8 * 1024 * 1024 } as const;

export function acceptedSizes(slot: SizeSlot): Size[] {
  return slot.rotates ? slot.sizes.flatMap(([w, h]): Size[] => [[w, h], [h, w]]) : [...slot.sizes];
}

export function appleSlotsFor(width: number, height: number): SizeSlot[] {
  return APPLE_SLOTS.filter((slot) => acceptedSizes(slot).some(([w, h]) => w === width && h === height));
}

export type GoogleVerdict = { phone: string[]; tablet: string[]; promoted: boolean };

// Each list holds the reasons for a "no". An empty list means the size is accepted.
export function googleVerdict(width: number, height: number): GoogleVerdict {
  const min = Math.min(width, height);
  const max = Math.max(width, height);
  const phone: string[] = [];
  if (min < GOOGLE_PHONE_RULES.minSide) phone.push(`The short side is less than ${GOOGLE_PHONE_RULES.minSide} px.`);
  if (max > GOOGLE_PHONE_RULES.maxSide) phone.push(`The long side is more than ${GOOGLE_PHONE_RULES.maxSide} px.`);
  // In whole numbers: 800 * 2.3 is less than 1840 in JavaScript.
  if (max * 10 > min * Math.round(GOOGLE_PHONE_RULES.maxRatio * 10))
    phone.push(`The long side is more than ${GOOGLE_PHONE_RULES.maxRatio} times the short side.`);
  const wide = max * 9 === min * 16;
  const tablet: string[] = [];
  if (min < GOOGLE_TABLET_RULES.minSide || max > GOOGLE_TABLET_RULES.maxSide)
    tablet.push(`Each side must be from 1,080 px to 7,680 px.`);
  if (!wide) tablet.push("The aspect ratio must be 16:9 or 9:16.");
  return { phone, tablet, promoted: !phone.length && wide && min >= 1080 };
}

export type NearSize = { slot: SizeSlot; size: Size };

// Displays that no new app needs. They are not a good target for a resize.
const OLD_SLOTS = new Set(["iphone-55", "iphone-47", "iphone-40", "iphone-35"]);

// The device that a picture of this shape is probably from.
function likelyPlatforms(width: number, height: number): readonly SizeSlot["platform"][] {
  const ratio = width / height;
  if (Math.max(width, height) < 600) return ["Apple Watch"];
  if (ratio < 0.6 || ratio >= 1.9) return ["iPhone"];
  // An iPad 11-inch size in landscape is almost the shape of a Mac display.
  if (ratio > 1.48 && width >= 1280) return ["Mac"];
  return ["iPhone", "iPad"];
}

// The accepted Apple size that needs the smallest crop, then the smallest scale.
// Between two similar sizes, the display that the store asks for wins.
export function nearestAppleSize(width: number, height: number): NearSize {
  // A few pixels away from an accepted size: that size, on any device.
  for (const slot of APPLE_SLOTS) {
    const size = acceptedSizes(slot).find(([w, h]) => Math.abs(w - width) <= 8 && Math.abs(h - height) <= 8);
    if (size) return { slot, size };
  }
  const platforms = likelyPlatforms(width, height);
  const cost = ({ slot, size }: NearSize) =>
    (slot.requirement ? 0 : 3) + Math.round(Math.abs(Math.log(width / height / (size[0] / size[1]))) * 200) + Math.abs(Math.log(size[0] / width)) / 10;
  return APPLE_SLOTS.filter((slot) => platforms.includes(slot.platform) && !OLD_SLOTS.has(slot.id))
    .flatMap((slot) => acceptedSizes(slot).map((size) => ({ slot, size })))
    .reduce((best, item) => (cost(item) < cost(best) ? item : best));
}

export const formatSize = ([width, height]: Size) => `${width} × ${height}`;
