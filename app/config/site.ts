export const SITE_NAME = "Screenshot Bro";
export const SITE_DESCRIPTION =
  "Native App Store and Google Play screenshot tool for Mac, iPad, and iPhone. Device frames, localization, batch export, and upload to both stores.";
export const SITE_TAGLINE =
  "Design and upload App Store and Google Play screenshots in minutes.";
export const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, "") ??
  "https://screenshotbro.app";

export const EARLY_ACCESS_EMAIL = "tleskiv@ninevastudios.com";
// Transfers and refunds for purchases made on the website (direct-download version).
export const WEB_PURCHASE_EMAIL = "info@ninevastudios.com";
export const APP_STORE_APP_ID = "6760177675";
// The slug the live store canonicalizes to: /app/screenshot-bro/id… and
// /app/id… both 301 here.
export const APP_STORE_SLUG = "screenshot-bro-mockup-maker";
export const APP_STORE_URL = `https://apps.apple.com/us/app/${APP_STORE_SLUG}/id${APP_STORE_APP_ID}`;

// Storefront used when we have no locale to go on. Apple does NOT geo-redirect
// a country-less /app/id… URL — it 301s everyone to /us/ — so the country
// segment is always written explicitly. See appStoreCtaUrl() in
// config/localization.ts for the per-locale storefront.
export const DEFAULT_APP_STORE_COUNTRY = "us";

// Direct (Developer ID) distribution, outside the Mac App Store. Pro is sold through a
// RevenueCat Web Purchase Link (Stripe); its success redirect is /thanks?redeem_url=…
export const DIRECT_DOWNLOAD_URL = "https://downloads.screenshotbro.app/ScreenshotBro.dmg";
export const APPCAST_URL = "/appcast.xml";
// Our own Homebrew tap (github.com/TarasOsiris/homebrew-tap) installs the same direct-download DMG.
export const HOMEBREW_TAP_URL = "https://github.com/TarasOsiris/homebrew-tap";
export const HOMEBREW_INSTALL_COMMAND = "brew install --cask tarasosiris/tap/screenshot-bro";
// The Windows beta (NSIS installer, updates itself from /windows/latest.yml). The permanent link, as the Mac's
// ScreenshotBro.dmg: a symlink to the newest installer, served no-cache so Cloudflare revalidates it.
export const WINDOWS_DOWNLOAD_URL = "https://downloads.screenshotbro.app/ScreenshotBro-Setup.exe";
export const MINIMUM_WINDOWS_VERSION = "10";
export const WINDOWS_REQUIREMENT = `Windows ${MINIMUM_WINDOWS_VERSION} and 11, 64-bit`;
// The free browser editor (one project), from the Windows/web port.
export const WEB_DEMO_URL = "https://demo.screenshotbro.app";
export const REDEMPTION_URL_SCHEME = "rc-6cc0af703b";
// Pro prices in US dollars, from App Store Connect and the live checkout (Nov 2026). Other
// storefronts show their own price in the App Store and at checkout.
export const APP_STORE_PRO = {
  monthly: { name: "Pro Monthly", price: "$4.99", period: "month" },
  yearly: { name: "Pro Yearly", price: "$29.99", period: "year" },
  lifetime: { name: "Pro Lifetime", price: "$59.99", period: "one-time" },
} as const;
export const APP_STORE_PRO_PLANS = [APP_STORE_PRO.monthly, APP_STORE_PRO.yearly, APP_STORE_PRO.lifetime];
export const WEB_PRO_LIFETIME_PRICE = "$30";

// Builds the clickable App Store product link. Deliberately carries no query
// params: campaign/platform params (`pt`, `ct`, `platform=mac`) sometimes broke
// the hand-off to the App Store app on mobile. The English slug resolves in
// every storefront; Apple matches on the id and rewrites it.
export function appStoreProductUrl(
  country: string = DEFAULT_APP_STORE_COUNTRY,
): string {
  return `https://apps.apple.com/${country}/app/${APP_STORE_SLUG}/id${APP_STORE_APP_ID}`;
}
export const CONTACT_MAILTO = `mailto:${EARLY_ACCESS_EMAIL}`;
export const REDDIT_COMMUNITY_URL = "https://www.reddit.com/r/ScreenshotBro/";
export const DISCORD_INVITE_URL = "https://discord.com/invite/ahnDehd";
export const NINEVA_STUDIOS_NAME = "Nineva Studios";
export const NINEVA_STUDIOS_URL = "https://ninevastudios.com/";

export type MoreAppKey =
  | "moreAppsCaptionsBro"
  | "moreAppsRoutines"
  | "moreAppsTableTennis"
  | "moreAppsTennis"
  | "moreAppsMenagerie"
  | "moreAppsSmashy";

// The footer's "More apps from us" block: our other sites, most relevant to
// Screenshot Bro users first. Names stay untranslated; `uiKey` is the localized
// one-line descriptor. Plain followed links (rel="noopener", no UTM) so the
// referral shows up in each site's analytics. SHOWCASE_APPS links the same
// apps' store pages on purpose; this list is for their websites. `slug` names the
// App Store icon in public/more-apps/ and `color` tints the card. Drop
// `comingSoon` when the app is in the stores.
export const MORE_APPS: {
  slug: string;
  uiKey: MoreAppKey;
  name: string;
  url: string;
  color: string;
  platforms?: string;
  comingSoon?: boolean;
}[] = [
  { slug: "captions-bro", uiKey: "moreAppsCaptionsBro", name: "Captions Bro", url: "https://captionsbro.app/", color: "#a855f7", platforms: "iPhone · iPad · Mac · Android" },
  { slug: "checklist-routines", uiKey: "moreAppsRoutines", name: "Checklist Routines", url: "https://routines.smashyapps.com/", color: "#2f9e44", platforms: "iPhone · iPad · Android" },
  { slug: "menagerie", uiKey: "moreAppsMenagerie", name: "Menagerie", url: "https://pet.smashyapps.com/", color: "#d9733a", platforms: "iPhone · Android", comingSoon: true },
  { slug: "table-tennis-tracker", uiKey: "moreAppsTableTennis", name: "Table Tennis Tracker", url: "https://ttapp.smashyapps.com/", color: "#ef4444", platforms: "iPhone · iPad · Android" },
  { slug: "tennis-tracker", uiKey: "moreAppsTennis", name: "Tennis Tracker", url: "https://tennisapp.smashyapps.com/", color: "#a3b818", platforms: "iPhone · iPad · Android" },
  { slug: "smashy-apps", uiKey: "moreAppsSmashy", name: "Smashy Apps", url: "https://smashyapps.com/", color: "#0b6be0" },
];
export const PRIMARY_CTA_LABEL = "Get Screenshot Bro";
export const TWITTER_HANDLE = "@soycastic";
export const X_PROFILE_URL = "https://x.com/soycastic";
export const THREADS_URL = "https://www.threads.com/@soycastic";
export const APP_CATEGORY = "Graphics & Design";
export const MINIMUM_MACOS_VERSION = "15.0";
export const MINIMUM_IPADOS_VERSION = "18.0";
export const SITE_KEYWORDS = [
  "App Store screenshots",
  "App Store screenshot tool",
  "App Store screenshot tool for Mac",
  "App Store screenshot generator",
  "Mac App Store screenshots",
  "Google Play screenshots",
  "screenshot maker",
  "device frames",
  "app marketing screenshots",
  "localized screenshots",
  "auto translate screenshots",
  "App Store Connect screenshots",
  "upload to App Store Connect",
  "App Store Connect API upload",
  "automatic App Store screenshots upload",
  "macOS screenshot designer",
  "iPad screenshot designer",
  "iPad app screenshot maker",
  "MCP server for App Store screenshots",
  "AI agent app screenshots",
  "Claude Code MCP screenshots",
].join(", ");

export type NavItem = {
  label: string;
  href: string;
};

// Home-page anchors for the drawer's Sections group. Features and Templates
// are left out: the Product group links their full pages.
export const NAV_ITEMS: NavItem[] = [
  { label: "Showcases", href: "#showcases" },
  { label: "FAQ", href: "#faq" },
];

export type SecondaryLinkKey =
  | "features"
  | "templates"
  | "pricing"
  | "press"
  | "blog"
  | "tutorials"
  | "changelog"
  | "docs"
  | "comparisons"
  | "vsFastlane"
  | "community"
  | "discord"
  | "contact"
  | "friends"
  | "privacy"
  | "terms";

export type SecondaryLink = {
  uiKey: SecondaryLinkKey;
  href: string;
  external?: boolean;
};

// The top bar (and the drawer's Product group): the indexable product pages
// first, then the two content hubs.
export const NAV_BAR_LINKS: SecondaryLink[] = [
  { uiKey: "features", href: "/features" },
  { uiKey: "templates", href: "/templates" },
  { uiKey: "pricing", href: "/pricing" },
  { uiKey: "blog", href: "/blog" },
  { uiKey: "docs", href: "/docs/help" },
];

export const PRODUCT_LINKS: SecondaryLink[] = [
  { uiKey: "features", href: "/features" },
  { uiKey: "templates", href: "/templates" },
  { uiKey: "pricing", href: "/pricing" },
  { uiKey: "blog", href: "/blog" },
  { uiKey: "tutorials", href: "/tutorials" },
  { uiKey: "changelog", href: "/changelog" },
  { uiKey: "docs", href: "/docs/help" },
];

export const COMMUNITY_LINKS: SecondaryLink[] = [
  { uiKey: "discord", href: DISCORD_INVITE_URL, external: true },
  { uiKey: "community", href: REDDIT_COMMUNITY_URL, external: true },
  { uiKey: "friends", href: "/friends" },
  { uiKey: "contact", href: "/support" },
];

export const COMPARISON_LINKS: SecondaryLink[] = [
  { uiKey: "comparisons", href: "/vs" },
  { uiKey: "vsFastlane", href: "/vs/fastlane-snapshot" },
  { uiKey: "press", href: "/press" },
];

export const LEGAL_LINKS: SecondaryLink[] = [
  { uiKey: "privacy", href: "/privacy" },
  { uiKey: "terms", href: "/terms" },
];

export const DOWNLOAD_BENEFITS = [
  "Mac, iPad and iPhone on the App Store, a direct download for Mac, and a Windows beta",
  "Full workflow: import, design, auto-translate, localize, export",
  "Upload straight to App Store Connect and Google Play — no more drag-and-drop in a browser tab",
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQS: FaqItem[] = [
  {
    question: "Is Screenshot Bro free?",
    answer:
      "Yes. The free tier is unlimited in time and lets you keep 1 project with up to 3 rows and 5 templates per row — full access to every device frame, shape, and locale, watermark-free exports, App Store Connect and Google Play upload, and iCloud sync included. Pro lifts the project, row, and template limits.",
  },
  {
    question: "How is this different from a web-based App Store screenshot generator?",
    answer:
      "Screenshot Bro is a native Mac, iPad, and iPhone app rather than a browser tool, so projects, screenshots, and fonts stay on disk and everyday editing needs no account and no internet connection. Rendering and batch export run on your own hardware instead of a server. If you are on Linux, want to collaborate in a shared browser session, or only need one or two images, a web-based App Store screenshot tool is the better fit — the alternatives page covers those cases.",
  },
  {
    question: "What do I need to run it?",
    answer:
      `macOS 15 (Sequoia) or later on Mac, iPadOS 18 or later on iPad, or iOS 18 or later on iPhone. The Windows beta runs on ${WINDOWS_REQUIREMENT}. No companion device, no account, no internet connection required for everyday editing.`,
  },
  {
    question: "Does my data leave my device?",
    answer:
      "Your work doesn't. Projects, screenshots, and fonts stay on disk. Auto-translation runs through Apple's on-device Translation framework — no API keys, no third-party servers. Optional iCloud Drive sync uses your personal iCloud account; we don't operate any intermediate servers. What does get sent is an anonymous crash report when something breaks, plus anonymous counts of milestones like 'an export finished' so we know what to improve — never your projects, images, or the text you write.",
  },
  {
    question: "How does localization work?",
    answer:
      "Pick from 81 language presets, or define your own code. Auto-translate fills in missing copy on-device. Translations save as per-locale text overrides, so layout, color, and images stay shared across every locale — design once, ship in every language. Exports are organized into locale folders ready for App Store Connect and Google Play, and the in-app uploaders match each locale to the store's own languages.",
  },
  {
    question: "Can I make Google Play screenshots too?",
    answer:
      "Yes. Android phone and tablet rows sit alongside iPhone, iPad, and Mac in the same project, each pre-set to pixel sizes Google Play accepts, and a bundled template covers the Google Play feature graphic. When the set is ready, upload it straight to your Play listing from inside the app.",
  },
  {
    question: "Can I drop simulator and device screenshots straight in?",
    answer:
      "Yes. Drop a folder of screenshots and Screenshot Bro routes each one to the right row by its pixel size — iPhone shots to the iPhone row, iPad to iPad, Android to Android.",
  },
  {
    question: "Can I upload to App Store Connect and Google Play from inside the app?",
    answer:
      "Yes. Configure your App Store Connect API key once (Issuer ID, Key ID, and .p8). Screenshot Bro auto-detects the right display type for each row, matches your project locales to App Store Connect localizations, and replaces existing screenshots in a single pass. For Google Play, import a service account JSON key once and enter your package name: each project language maps to its Play listing language, and the upload is staged as a Play edit that is committed only when you confirm. No drag-and-drop in the browser for either store.",
  },
  {
    question: "Can an AI agent build my screenshots?",
    answer:
      "Yes. Screenshot Bro hosts an opt-in local MCP server on Mac, so an assistant like Claude Code, Claude Desktop, or Cursor can create projects, lay out rows and shapes, import screenshots, translate copy, render previews it can actually look at, export, and upload a finished set to App Store Connect or Google Play. The server listens on 127.0.0.1 only, every request needs an access token you copy from Settings, and every change the agent makes is undoable with ⌘Z.",
  },
  {
    question: "Does it sync between devices?",
    answer:
      "Yes — opt-in iCloud Drive sync keeps projects, screenshots, and fonts available on every Mac, iPad and iPhone signed into your Apple Account. Conflicts merge field-by-field with last-writer-wins, so editing the same project on multiple devices converges cleanly.",
  },
  {
    question: "Where do I get support?",
    answer:
      "Join the Screenshot Bro Discord — it is the fastest way to reach the maker, report a bug, ask how something works, and see what is shipping next. Email works too for anything private or account-specific, and the help docs cover every part of the editor.",
  },
];

export type FeatureIconKey =
  | "templates"
  | "device"
  | "gradient"
  | "shapes"
  | "align"
  | "export"
  | "upload"
  | "project"
  | "native"
  | "cloud"
  | "fonts"
  | "starter"
  | "keyboard"
  | "privacy"
  | "batch"
  | "free"
  | "automation";

export type FeatureItem = {
  icon: FeatureIconKey;
  title: string;
  description: string;
  accent: string;
};

export const FEATURES: FeatureItem[] = [
  {
    icon: "templates",
    title: "Multi-Template Editing",
    description:
      "Edit once, update every variant. Change a shape or text and it flows across all your screenshots simultaneously.",
    accent: "var(--color-accent)",
  },
  {
    icon: "device",
    title: "Device Frames",
    description:
      'iPhone 18 Pro, the iPhone 17 series, iPhone Duo, iPad Pro 11" & 13", MacBook, iMac, Apple Watch Ultra 3, and Android phone & tablet frames for App Store and Google Play screenshots. Accurate bezels, configurable body colors, and per-row defaults.',
    accent: "var(--color-mint)",
  },
  {
    icon: "gradient",
    title: "Backgrounds & Spanning",
    description:
      "Solid colors, linear/radial/angular gradients with multi-stop editor, or images with fill, fit, stretch, and tile modes. Backgrounds can span across multiple templates in a row.",
    accent: "var(--color-warm)",
  },
  {
    icon: "shapes",
    title: "Shape Tools + SVG",
    description:
      "Rectangles, circles, stars, text, images, SVGs, and device frames. Inline text editing, outlines, fill modes, shape clipping, and full transform controls.",
    accent: "var(--color-rose)",
  },
  {
    icon: "align",
    title: "Smart Alignment",
    description:
      "Snap guides appear as you drag, keeping everything lined up. Nudge with arrow keys, Option-drag to duplicate, Shift-drag to lock aspect ratio.",
    accent: "var(--color-accent-light)",
  },
  {
    icon: "export",
    title: "Localized Export",
    description:
      "Export PNG or JPEG at the exact pixel size of each row, for every locale at once. Auto-organized folders by locale and row for App Store Connect, Google Play, and launch assets.",
    accent: "var(--color-warm-light)",
  },
  {
    icon: "upload",
    title: "Upload to App Store Connect & Google Play",
    description:
      "One-click upload straight to App Store Connect or your Google Play listing. Display types and Play image types are detected from row size, project locales are matched to each store's languages, and a preflight catches problems before anything reaches Apple or Google.",
    accent: "var(--color-warm)",
  },
  {
    icon: "automation",
    title: "AI Agents & MCP",
    description:
      "An opt-in local MCP server on Mac lets Claude Code, Claude Desktop, or Cursor drive the app — create projects, lay out rows and shapes, import screenshots, translate, render previews, export, and upload to App Store Connect or Google Play. Loopback-only, token-protected, and every change is undoable.",
    accent: "var(--color-accent-light)",
  },
  {
    icon: "project",
    title: "Localization Built In",
    description:
      "81 language presets from English to Arabic, Hindi, and CJK. Auto-translate missing copy, then fine-tune per-shape text, position, and image overrides with translation progress tracking.",
    accent: "var(--color-mint)",
  },
  {
    icon: "native",
    title: "Native Mac, iPad & iPhone",
    description:
      "Built with Swift and SwiftUI for Mac, iPad and iPhone. No Electron, no browser tab. Instant launch, native performance, auto-save, full undo/redo.",
    accent: "var(--color-accent)",
  },
  {
    icon: "cloud",
    title: "iCloud Sync",
    description:
      "Opt-in iCloud Drive sync keeps projects available across your Macs, iPads and iPhones. Last-writer-wins merge with tombstone-aware conflict resolution.",
    accent: "var(--color-mint)",
  },
  {
    icon: "fonts",
    title: "Custom Fonts",
    description:
      "Import your own .ttf, .otf, or .ttc font files. Use any typeface in text shapes — no system font limitations.",
    accent: "var(--color-warm)",
  },
  {
    icon: "starter",
    title: "Project Templates",
    description:
      "Start from built-in templates with pre-configured layouts, device frames, and backgrounds. Jump straight into designing.",
    accent: "var(--color-rose)",
  },
  {
    icon: "keyboard",
    title: "Keyboard Shortcuts",
    description:
      "Nudge, duplicate, cut/copy/paste, z-order, zoom, locale cycling, and select — all from the keyboard. Shift-nudge for 10px jumps, Option-drag to clone.",
    accent: "var(--color-accent-light)",
  },
  {
    icon: "privacy",
    title: "Privacy-First",
    description:
      "Auto-translate runs on-device through Apple's Translation framework. No API keys, no accounts, no ad tracking — projects, fonts, and screenshots stay on your device.",
    accent: "var(--color-warm-light)",
  },
  {
    icon: "batch",
    title: "Batch Image Import",
    description:
      "Drop a folder of screenshots and let device size auto-detect from filename. Bulk-fill a row with iPhone, iPad, or Mac shots without naming a single file.",
    accent: "var(--color-mint)",
  },
  {
    icon: "free",
    title: "Free Forever Tier",
    description:
      "1 project, 3 rows, 5 templates per row — with every device frame, all 81 locales, and every export format. No watermark, no trial expiry, no signup.",
    accent: "var(--color-rose)",
  },
];

export type FeatureShowcase = {
  id: string;
  // Rendered in place of `media` by a built-in illustration instead of a video.
  visual?: "mcp";
  label: string;
  title: string;
  description: string;
  media: string; // path to gif/video/image in public/
  mediaAlt: string;
  mediaWidth: number; // intrinsic media width, reserves aspect-ratio space
  mediaHeight: number; // intrinsic media height
};

export const FEATURE_SHOWCASES: FeatureShowcase[] = [
  {
    id: "batch-import",
    label: "Batch Import",
    title: "Drag, drop, done.",
    description:
      "Drag and drop multiple screenshots at once — Screenshot Bro imports them all and automatically wraps each one in the device frame. No manual placement, no tedious one-by-one workflow.",
    media: "/showcases/batch-export.mp4",
    mediaWidth: 1280,
    mediaHeight: 818,
    mediaAlt:
      "Dragging and dropping multiple screenshots that automatically get wrapped in device frames",
  },
  {
    id: "auto-upload",
    label: "Auto Upload",
    title: "Upload to App Store Connect and Google Play in one click.",
    description:
      "Connect your App Store Connect API key or Google Play service account once, then push rendered screenshots straight to the right app, version, display type, and locale. Auto-detected sizes, locale matching, preflight checks, and one-pass replace — no drag-and-drop in the browser.",
    media: "/showcases/autoupload.mp4",
    mediaWidth: 1280,
    mediaHeight: 988,
    mediaAlt:
      "Uploading screenshots directly from Screenshot Bro to App Store Connect with auto-detected display types and matched locales",
  },
  {
    id: "shapes",
    label: "Shapes & Layers",
    title: "Build it up, layer by layer.",
    description:
      "Add rectangles, circles, stars, text, images, and SVGs — then resize, rotate, and style each one. Set fill colors, gradients, opacity, outlines, and corner radius right from the inspector. Stack layers, Shift-drag to lock aspect ratio, and snap to pixel-perfect alignment.",
    media: "/showcases/shapes.mp4",
    mediaWidth: 1620,
    mediaHeight: 1080,
    mediaAlt:
      "Adding and manipulating shapes on the screenshot canvas with resize handles and style controls",
  },
  {
    id: "backgrounds",
    label: "Backgrounds",
    title: "Make cool backgrounds.",
    description:
      "Choose from 16 gradient presets, build your own with the multi-stop editor, or drop in images with fill, fit, stretch, and tile modes. Backgrounds can span across multiple templates in a row for seamless, edge-to-edge designs. Adjust angle, opacity, and color stops — everything updates live.",
    media: "/showcases/backgrounds.mp4",
    mediaWidth: 1280,
    mediaHeight: 804,
    mediaAlt:
      "Switching between gradient presets, solid colors, and spanning backgrounds across multiple screenshot templates",
  },
  {
    id: "device-frames",
    label: "Device Frames",
    title: "Customize device frames.",
    description:
      "Pick from a library of device bezels — iPhone, iPad, MacBook, iMac, and Android phones & tablets. Swap frames, choose body colors, and match your brand without re-importing screenshots.",
    media: "/showcases/frames.mp4",
    mediaWidth: 1280,
    mediaHeight: 794,
    mediaAlt:
      "Selecting and customizing device frames around app screenshots",
  },
  {
    id: "ai-agents",
    label: "AI Agents & MCP",
    title: "Let your AI agent do the busywork.",
    description:
      "Turn on the local MCP server and Claude Code, Claude Desktop, or Cursor can drive Screenshot Bro: create a project, lay out rows and shapes, import screenshots, translate copy, look at rendered previews, export, and upload the set to App Store Connect or Google Play. It listens on 127.0.0.1 only, needs a token from Settings, and every change undoes with ⌘Z.",
    media: "",
    visual: "mcp",
    mediaWidth: 1280,
    mediaHeight: 820,
    mediaAlt:
      "An AI agent session calling Screenshot Bro MCP tools to build, translate, render and upload App Store and Google Play screenshots",
  },
];

export type ShowcaseApp = {
  name: string;
  icon: string;
  url: string;
};

export const SHOWCASE_APPS: ShowcaseApp[] = [
  {
    name: "Refuells",
    icon: "/showcase/refuells.jpg",
    url: "https://apps.apple.com/us/app/fuel-trip-tracker-refuells/id6756374694",
  },
  {
    name: "AdRadar",
    icon: "/showcase/adradar.jpg",
    url: "https://apps.apple.com/us/app/adradar-adsense-admob-stats/id6747883093",
  },
  {
    name: "TT Tracker",
    icon: "/showcase/tt-tracker.jpg",
    url: "https://apps.apple.com/us/app/ping-pong-table-tennis-log/id6758044383",
  },
  {
    name: "My Checklist Routines",
    icon: "/showcase/checklist-routines.jpg",
    url: "https://apps.apple.com/us/app/routine-checklist-planner/id6759321248",
  },
  {
    name: "Utorbu",
    icon: "/showcase/utorbu.jpg",
    url: "https://apps.apple.com/ua/app/utorbu/id6759218990",
  },
  {
    name: "Chapper",
    icon: "/showcase/chapper.jpg",
    url: "https://apps.apple.com/us/app/chapper-ai-lm-studio-client/id6760984679",
  },
  {
    name: "OneTap",
    icon: "/showcase/onetap.jpg",
    url: "https://apps.apple.com/us/app/clipboard-manager-onetap/id1639795583",
  },
  {
    name: "Pocket",
    icon: "/showcase/pocket.jpg",
    url: "https://apps.apple.com/us/app/pocket-budget-expense-track/id6745982820",
  },
  {
    name: "ChronoType",
    icon: "/showcase/chronotype.jpg",
    url: "https://apps.apple.com/us/app/chronotype-body-clock/id6761485174",
  },
  {
    name: "Wisp",
    icon: "/showcase/wisp.jpg",
    url: "https://apps.apple.com/us/app/wisp-wishlist-gift-registry/id6747362899",
  },
  {
    name: "Librera Reader",
    icon: "/showcase/librera.jpg",
    url: "https://play.google.com/store/apps/details?id=com.foobnix.pdf.reader",
  },
  {
    name: "PocketMates",
    icon: "/showcase/pocketmates.jpg",
    url: "https://apps.apple.com/ua/app/pocketmates-expense-tracker/id6763726732",
  },
  {
    name: "Localify",
    icon: "/showcase/localify.jpg",
    url: "https://apps.apple.com/us/app/localify-app-ai-localization/id6766060498",
  },
  {
    name: "GrammarTrack",
    icon: "/showcase/grammartrack.jpg",
    url: "https://apps.apple.com/ua/app/grammartrack-english-grammar/id6748993866?l=uk",
  },
  {
    name: "Weekline",
    icon: "/showcase/weekline.jpg",
    url: "https://apps.apple.com/us/app/weekline-weekly-planner-todo/id6773311167",
  },
  {
    name: "Dibsify",
    icon: "/showcase/dibsify.jpg",
    url: "https://apps.apple.com/us/app/dibsify-wishlist-rsvp-event/id6769796676",
  },
  {
    name: "DoGether",
    icon: "/showcase/dogether.jpg",
    url: "https://apps.apple.com/ua/app/dogether-family-chore-chart/id6777069731",
  },
  {
    name: "Rankor",
    icon: "/showcase/rankor.jpg",
    url: "https://apps.apple.com/us/app/app-ratings-ranks-rankor/id6758963944",
  },
  {
    name: "ImageTracker",
    icon: "/showcase/imagetracker.jpg",
    url: "https://apps.apple.com/ua/app/webcam-widgets-imagetracker/id6466650127",
  },
  {
    name: "Under My Roof",
    icon: "/showcase/under-my-roof.jpg",
    url: "https://apps.apple.com/ua/app/under-my-roof-home-inventory/id1524335878?l=uk",
  },
  {
    name: "Captions Bro",
    icon: "/showcase/captions-bro.jpg",
    url: "https://apps.apple.com/us/app/captions-bro-auto-subtitles/id6770987720",
  },
  {
    name: "Tennis Tracker",
    icon: "/showcase/tennis-tracker.jpg",
    url: "https://apps.apple.com/us/app/tennis-tracker-match-log/id6821315884",
  },
];

export type AppScreenshot = {
  src: string;
  alt: string;
  caption: string;
};

export const APP_SCREENSHOTS: AppScreenshot[] = [
  {
    src: "/screenshots/01_screenshot.webp",
    alt: "Screenshot Bro editor showing multi-template App Store screenshot design with device frames",
    caption: "Design pretty App Store screenshots",
  },
  {
    src: "/screenshots/02_screenshot.webp",
    alt: "Batch export view with all project screenshots ready for App Store and Google Play upload",
    caption: "Export the whole project at once",
  },
  {
    src: "/screenshots/03_screenshot.webp",
    alt: "Template picker showing multiple built-in layout templates for iPhone and iPad",
    caption: "Pick from built-in templates",
  },
  {
    src: "/screenshots/04_screenshot.webp",
    alt: "Localization editor with German locale showing per-shape text overrides",
    caption: "Localize screenshots easily",
  },
  {
    src: "/screenshots/05_screenshot.webp",
    alt: "Device frame selection showing MacBook, iPad, and iPhone frames on canvas",
    caption: "Add real device frames",
  },
  {
    src: "/screenshots/06_screenshot.webp",
    alt: "Background editor with gradient presets, color picker, and angle controls",
    caption: "Make beautiful backgrounds",
  },
  {
    src: "/screenshots/07_screenshot.webp",
    alt: "Shape tools with SVGs, stars, and colorful vector elements on the canvas",
    caption: "Add SVGs, shapes, and images",
  },
];

export type WorkflowStep = {
  step: string;
  title: string;
  description: string;
};

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Set Up Rows",
    description:
      'Pick your device sizes — iPhone, iPad, Mac, or Android phone and tablet, each preset to the pixels its store expects. Add as many rows as you need.',
  },
  {
    step: "02",
    title: "Design & Localize",
    description:
      "Drop in device frames, add text and shapes, choose a background. Add locales, auto-translate missing copy, and tune per-shape text overrides so every language stays pixel-perfect.",
  },
  {
    step: "03",
    title: "Export All",
    description:
      "Hit export. Get organized folders by locale and row, every screenshot at the exact size the store expects. One click.",
  },
  {
    step: "04",
    title: "Upload to App Store Connect and Google Play",
    description:
      "Connect your App Store Connect API key or Google Play service account once, then push screenshots straight to the right app, version, display type, and locale — no manual drag-and-drop into the browser.",
  },
];
