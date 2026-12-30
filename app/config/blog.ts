export const BLOG_CATEGORIES = ["Reference", "Guide", "Comparison"] as const;
export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  // Set when the article is revised (e.g. after re-checking a competitor's
  // pricing). Falls back to `date` for schema, meta and sitemap lastmod.
  dateModified?: string;
  readTime: string;
  category: BlogCategory;
  keywords?: string[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "app-store-screenshots-not-showing",
    title: "App Store Screenshots Not Showing or Not Updating: Fixes",
    description:
      "Screenshots missing in App Store search, old ones still live, or uploads that vanish in App Store Connect. Each cause, how to check it, and what to do.",
    date: "2026-12-30",
    readTime: "7 min read",
    category: "Guide",
    keywords: [
      "app store screenshots not showing",
      "why app store does not show screenshots",
      "app store screenshots not updating",
      "app store connect screenshots not showing",
      "app store search no screenshots",
    ],
  },
  {
    slug: "fastlane-2-243-screenshot-changes",
    title: "fastlane 2.243.0: What Changed for Screenshots",
    description:
      "fastlane 2.243.0 changes deliver, supply, snapshot and frameit: per-set screenshot sync that deletes extras, custom product page uploads, and more.",
    date: "2026-12-14",
    readTime: "6 min read",
    category: "Guide",
    keywords: [
      "fastlane 2.243.0",
      "fastlane deliver sync_screenshots",
      "fastlane frameit iPad Pro M5",
      "fastlane supply clear_missing_screenshot_types",
      "fastlane snapshot report_only",
    ],
  },
  {
    slug: "app-store-screenshot-majority-rule",
    title: "App Store Screenshot Majority Rule (Guideline 2.3.3)",
    description:
      "App Review now says over half your screenshots per device and language must show the app in use. The rule, Apple's examples, and how to audit your set.",
    date: "2026-10-12",
    readTime: "7 min read",
    category: "Guide",
    keywords: [
      "app store screenshot majority rule",
      "app store guideline 2.3.3",
      "app store screenshots rejected",
      "screenshots must show app in use",
      "app review screenshot guidance",
    ],
  },
  {
    slug: "iphone-duo-app-store-screenshots",
    title: "iPhone Duo App Store Screenshots: Sizes and Setup",
    description:
      "iPhone Duo screenshot sizes: 2007×2853 inner and 1398×2034 outer display. When they are required, the product page badge, and how to make both sets.",
    date: "2026-10-05",
    dateModified: "2026-12-30",
    readTime: "11 min read",
    category: "Reference",
    keywords: [
      "iphone duo app store screenshots",
      "iphone duo screenshot size",
      "iphone duo screenshot dimensions",
      "iphone duo inner display screenshot",
      "iphone duo outer display screenshot",
      "foldable iphone app store screenshots",
      "iphone duo simulator screenshots",
    ],
  },
  {
    slug: "googlebook-google-play-screenshots",
    title: "Googlebook Ships: Your Play Large-Screen Screenshots",
    description:
      "Android laptops went on sale October 4. No new Play screenshot size — but the Large screens slot most listings leave empty now carries real distribution.",
    date: "2026-10-05",
    dateModified: "2026-12-27",
    readTime: "9 min read",
    category: "Guide",
    keywords: [
      "googlebook google play screenshots",
      "google play large screen screenshots",
      "chromebook play store screenshots",
      "google play tablet screenshot size",
      "android laptop app listing",
    ],
  },
  {
    slug: "app-store-creative-assets",
    title: "App Store Header and Search Results Assets: Sizes and Rules",
    description:
      "Sizes and safe areas for the App Store product page header, search results and universal assets: 3840×1646, 3840×2560, 5244×2950. Upload steps and rules.",
    date: "2026-09-27",
    dateModified: "2026-12-30",
    readTime: "10 min read",
    category: "Guide",
    keywords: [
      "app store creative assets",
      "app store product page header",
      "app store search result asset",
      "app store connect asset library",
      "app store product page 2026",
    ],
  },
  {
    slug: "screenshot-bro-mcp-server",
    title: "Screenshot Bro MCP: Automate App Store Screenshots",
    description:
      "Turn on the Screenshot Bro MCP server and let Claude Code, Claude Desktop or Cursor build, translate, preview and export your App Store screenshots.",
    date: "2026-08-26",
    dateModified: "2026-11-16",
    readTime: "12 min read",
    category: "Guide",
    keywords: [
      "screenshot bro mcp",
      "mcp server app store screenshots",
      "claude code app store screenshots",
      "ai agent app store screenshots",
      "automate app store screenshots mac",
      "model context protocol screenshot tool",
    ],
  },
  {
    slug: "butterkit-alternative",
    title: "ButterKit Alternative: Two Native Mac Screenshot Apps",
    description:
      "ButterKit and Screenshot Bro are both native Mac App Store screenshot apps. How they differ on macOS version, translation, Google Play and free tiers.",
    date: "2026-08-25",
    readTime: "10 min read",
    category: "Comparison",
    keywords: [
      "butterkit alternative",
      "butterkit vs screenshot bro",
      "native mac app store screenshot app",
      "app store screenshot tool macos 15",
      "google play screenshot upload mac",
      "app screenshot localization without api key",
    ],
  },
  {
    slug: "best-app-store-screenshot-tools-for-mac",
    title: "Best App Store Screenshot Tools for Mac (2026)",
    description:
      "The native Mac options for App Store screenshots compared: Screenshot Bro, Screenshot Studio, Rotato, Fastlane frameit, Mockuuups Studio, Figma and Sketch.",
    date: "2026-08-17",
    dateModified: "2026-08-20",
    readTime: "8 min read",
    category: "Comparison",
    keywords: [
      "best app store screenshot tool for mac",
      "mac app store screenshot generator",
      "native screenshot generator mac",
      "app screenshot app for mac",
      "offline app store screenshot tool",
      "app store screenshot software mac",
    ],
  },
  {
    slug: "best-app-screenshot-localization-tools",
    title: "Best App Screenshot Localization Tools (2026)",
    description:
      "Which tools translate App Store and Google Play screenshots well: language coverage, built-in translation, per-locale overrides and export, compared.",
    date: "2026-08-17",
    dateModified: "2026-08-20",
    readTime: "8 min read",
    category: "Comparison",
    keywords: [
      "app screenshot localization tools",
      "localize app store screenshots tool",
      "translate app store screenshots",
      "multi language app screenshots",
      "screenshot translation software",
      "localized screenshots generator",
    ],
  },
  {
    slug: "best-google-play-screenshot-tools",
    title: "Best Google Play Screenshot Tools (2026)",
    description:
      "Tools that handle a full Google Play listing: phone and tablet screenshots, the 1024x500 feature graphic, Android device frames and localization, compared.",
    date: "2026-08-17",
    dateModified: "2026-08-20",
    readTime: "7 min read",
    category: "Comparison",
    keywords: [
      "google play screenshot tools",
      "google play screenshot generator",
      "play store screenshot maker",
      "feature graphic generator",
      "android app screenshot tool",
      "play store listing graphics tool",
    ],
  },
  {
    slug: "screenshot-bro-alternatives",
    title: "Screenshot Bro Alternatives: When to Use Another Tool",
    description:
      "An honest list of Screenshot Bro alternatives from its own maker: which tool to use for Windows, Apple Watch, CI automation, 80+ languages or video.",
    date: "2026-08-17",
    dateModified: "2026-10-19",
    readTime: "7 min read",
    category: "Comparison",
    keywords: [
      "screenshot bro alternatives",
      "screenshot bro alternative",
      "screenshot bro vs",
      "app store screenshot tool comparison",
      "screenshot bro competitors",
      "alternatives to screenshot bro",
    ],
  },
  {
    slug: "appscreens-alternative",
    title: "AppScreens Alternative: Native Mac Screenshot Editor",
    description:
      "Looking for an AppScreens alternative? How Screenshot Bro compares: native Mac app, watermark-free exports, 81 locales, direct store upload.",
    date: "2026-08-17",
    dateModified: "2026-10-19",
    readTime: "6 min read",
    category: "Comparison",
    keywords: [
      "appscreens alternative",
      "appscreens alternatives",
      "appscreens vs",
      "appscreens pricing",
      "app store screenshot generator alternative",
      "native appscreens alternative",
    ],
  },
  {
    slug: "screenshots-pro-alternative",
    title: "Screenshots Pro Alternative: A Native Screenshot App",
    description:
      "Looking for a Screenshots Pro alternative? How Screenshot Bro compares: native editing, localization and direct App Store Connect upload, not an API.",
    date: "2026-08-17",
    dateModified: "2026-10-19",
    readTime: "6 min read",
    category: "Comparison",
    keywords: [
      "screenshots pro alternative",
      "screenshots.pro alternative",
      "screenshots pro vs",
      "app screenshot api alternative",
      "app store screenshot automation",
      "screenshot generator alternative",
    ],
  },
  {
    slug: "rotato-alternative",
    title: "Rotato Alternative for App Store Screenshot Sets",
    description:
      "Looking for a Rotato alternative? Rotato does 3D mockups and video; Screenshot Bro builds the flat App Store and Google Play set in every size and locale.",
    date: "2026-08-17",
    dateModified: "2026-08-20",
    readTime: "6 min read",
    category: "Comparison",
    keywords: [
      "rotato alternative",
      "rotato alternatives",
      "rotato vs",
      "3d mockup alternative",
      "app store screenshot mac app",
      "rotato app store screenshots",
    ],
  },
  {
    slug: "placeit-alternative",
    title: "Placeit Alternative for App Store Screenshots",
    description:
      "Looking for a Placeit alternative for app screenshots? A broad library with watermarked free downloads versus a focused, watermark-free store tool.",
    date: "2026-08-17",
    dateModified: "2026-08-20",
    readTime: "6 min read",
    category: "Comparison",
    keywords: [
      "placeit alternative",
      "placeit alternatives",
      "placeit app store screenshots",
      "placeit watermark",
      "app mockup alternative",
      "app screenshot generator alternative",
    ],
  },
  {
    slug: "mockuuups-studio-alternative",
    title: "Mockuuups Studio Alternative for Store Screenshots",
    description:
      "Looking for a Mockuuups Studio alternative? Mockup libraries frame one image at a time; Screenshot Bro builds a localized store set from one canvas.",
    date: "2026-08-17",
    dateModified: "2026-08-20",
    readTime: "6 min read",
    category: "Comparison",
    keywords: [
      "mockuuups studio alternative",
      "mockuuups alternative",
      "mockup generator alternative",
      "app store screenshot mockups",
      "device mockup alternative",
      "figma mockup plugin alternative",
    ],
  },
  {
    slug: "canva-app-store-screenshots",
    title: "App Store Screenshots in Canva: How To and When Not",
    description:
      "How to make App Store screenshots in Canva step by step, plus the point where duplicating designs per device size and language stops being worth it.",
    date: "2026-08-17",
    dateModified: "2026-08-20",
    readTime: "6 min read",
    category: "Comparison",
    keywords: [
      "app store screenshots canva",
      "canva app store screenshot",
      "canva app screenshot template",
      "make app screenshots in canva",
      "canva app store screenshot size",
      "canva alternative app screenshots",
    ],
  },
  {
    slug: "appmockup-alternative",
    title: "AppMockUp Alternative With Projects and Locales",
    description:
      "Looking for an AppMockUp alternative? AppMockUp Studio is free in the browser; Screenshot Bro adds saved projects, 81 locales, batch export and upload.",
    date: "2026-08-17",
    dateModified: "2026-08-20",
    readTime: "6 min read",
    category: "Comparison",
    keywords: [
      "appmockup alternative",
      "app mockup alternative",
      "appmockup studio alternative",
      "free app screenshot generator alternative",
      "app store screenshot tool free",
      "browser screenshot generator alternative",
    ],
  },
  {
    slug: "screenshot-studio-alternative",
    title: "Screenshot Studio Alternative: Two Native Mac Apps",
    description:
      "Screenshot Studio vs Screenshot Bro: two native Apple-platform screenshot apps compared on device coverage, translation, free tiers and project files.",
    date: "2026-08-17",
    dateModified: "2026-08-20",
    readTime: "6 min read",
    category: "Comparison",
    keywords: [
      "screenshot studio alternative",
      "screenshot studio vs screenshot bro",
      "app store screenshot studio alternative",
      "native mac screenshot app comparison",
      "mac app store screenshot tool",
      "screenshot studio review",
    ],
  },
  {
    slug: "applaunchpad-alternative",
    title: "AppLaunchpad Alternative: A Native App Store Screenshot App",
    description:
      "Looking for an AppLaunchpad alternative? How Screenshot Bro compares: native Mac app, device frames, localization, direct App Store Connect upload.",
    date: "2026-06-18",
    dateModified: "2026-10-19",
    readTime: "6 min read",
    category: "Comparison",
    keywords: [
      "applaunchpad alternative",
      "applaunchpad alternatives",
      "app store screenshot generator alternative",
      "applaunchpad vs",
      "free applaunchpad alternative",
      "native screenshot generator",
    ],
  },
  {
    slug: "previewed-alternative",
    title: "Previewed Alternative: Store-Ready App Screenshots",
    description:
      "Looking for a Previewed alternative? How Screenshot Bro compares: store-ready screenshots at exact sizes, localization and direct App Store Connect upload.",
    date: "2026-06-18",
    dateModified: "2026-10-19",
    readTime: "6 min read",
    category: "Comparison",
    keywords: [
      "previewed alternative",
      "previewed app alternative",
      "previewed.app alternative",
      "app mockup tool alternative",
      "app screenshot generator alternative",
      "3d mockup alternative",
    ],
  },
  {
    slug: "shotbot-alternative",
    title: "Shotbot Alternative: From Framing to Full Screenshot Design",
    description:
      "Looking for a Shotbot alternative? How Screenshot Bro compares for designing full localized App Store screenshot sets, not just framing single shots.",
    date: "2026-06-18",
    dateModified: "2026-08-20",
    readTime: "6 min read",
    category: "Comparison",
    keywords: [
      "shotbot alternative",
      "shotbot alternatives",
      "screenshot framing app alternative",
      "shotbot vs",
      "app screenshot designer",
      "frame screenshots alternative",
    ],
  },
  {
    slug: "publish-app-on-google-play",
    title: "How to Publish an App on Google Play: Step-by-Step (2026)",
    description:
      "A 2026 step-by-step for publishing an app on Google Play: Play Console account, store listing, policy declarations, App Bundle upload, and production rollout.",
    date: "2026-06-18",
    readTime: "10 min read",
    category: "Guide",
    keywords: [
      "how to publish an app on google play",
      "publish app google play",
      "google play console submission",
      "upload app to google play",
      "google play store listing",
      "release app on google play",
    ],
  },
  {
    slug: "google-play-promo-video",
    title: "Google Play Promo Video: Specs and How to Add One",
    description:
      "How the Google Play promo video works in 2026: it is a YouTube URL, not an upload. Specs, rules, where it appears, and how it differs from iOS.",
    date: "2026-06-18",
    readTime: "7 min read",
    category: "Reference",
    keywords: [
      "google play promo video",
      "google play video specs",
      "add promo video google play",
      "play store promo video",
      "google play youtube video",
      "google play feature graphic video",
    ],
  },
  {
    slug: "app-store-description-that-converts",
    title: "How to Write an App Store Description That Converts",
    description:
      "How to write App Store and Google Play descriptions that convert: what each field does, the first-three-lines rule, and how iOS and Play differ.",
    date: "2026-06-18",
    readTime: "9 min read",
    category: "Guide",
    keywords: [
      "app store description",
      "how to write app store description",
      "app description that converts",
      "google play description",
      "app store promotional text",
      "app store listing copy",
    ],
  },
  {
    slug: "app-store-keyword-research",
    title: "App Store Keyword Research: How to Choose Keywords (2026)",
    description:
      "How to research and choose App Store keywords in 2026: how the iOS keyword field works, how to use it efficiently, and how Google Play differs.",
    date: "2026-06-18",
    readTime: "9 min read",
    category: "Guide",
    keywords: [
      "app store keyword research",
      "app store keywords",
      "how to choose app store keywords",
      "ios keyword field",
      "app store optimization keywords",
      "google play keywords",
    ],
  },
  {
    slug: "app-store-screenshots-for-games",
    title: "App Store Screenshots for Games: What Converts",
    description:
      "How to design App Store and Google Play screenshots for games: lead with gameplay, match orientation, write captions, and the Play feature graphic.",
    date: "2026-06-18",
    readTime: "8 min read",
    category: "Guide",
    keywords: [
      "app store screenshots for games",
      "game screenshots app store",
      "mobile game screenshots",
      "game app store listing",
      "google play game screenshots",
      "game screenshot design",
    ],
  },
  {
    slug: "app-store-screenshots-for-fitness-apps",
    title: "App Store Screenshots for Fitness Apps: What Converts",
    description:
      "How to design App Store screenshots for fitness and wellness apps: sell the outcome, match the visual tone, and handle health data and claims.",
    date: "2026-06-18",
    readTime: "8 min read",
    category: "Guide",
    keywords: [
      "app store screenshots for fitness apps",
      "fitness app screenshots",
      "health app screenshots",
      "workout app store listing",
      "wellness app screenshots",
      "fitness app marketing",
    ],
  },
  {
    slug: "change-app-store-screenshots-without-updating-app",
    title: "Can You Change App Store Screenshots Without an Update?",
    description:
      "When you can change App Store and Google Play screenshots without shipping a build — the iOS version rules, custom product pages, and how Play differs.",
    date: "2026-06-18",
    readTime: "7 min read",
    category: "Guide",
    keywords: [
      "change app store screenshots without updating app",
      "update app store screenshots",
      "edit app store screenshots",
      "change screenshots without app update",
      "update screenshots google play",
      "app store metadata update",
    ],
  },
  {
    slug: "best-free-app-store-screenshot-generators",
    title: "Best Free App Store Screenshot Generators: Limits Compared",
    description:
      "What 14 App Store screenshot generators give you for free: watermark, account, sizes, Google Play and languages. With sources, and which one to use when.",
    date: "2026-06-18",
    dateModified: "2026-12-30",
    readTime: "9 min read",
    category: "Comparison",
    keywords: [
      "free app store screenshot generator",
      "best free screenshot generator",
      "free app screenshot maker",
      "app store screenshot tool free",
      "free device mockup generator",
      "google play screenshot generator free",
    ],
  },
  {
    slug: "mac-app-store-screenshot-sizes",
    title: "Mac App Store Screenshot Sizes and Requirements (2026)",
    description:
      "The accepted Mac App Store screenshot sizes for 2026 — 1280×800 to 2880×1800 at 16:10 — plus format rules and how Mac screenshots differ from iPhone and iPad.",
    date: "2026-06-18",
    readTime: "7 min read",
    category: "Reference",
    keywords: [
      "mac app store screenshot size",
      "macOS app screenshots",
      "mac screenshot dimensions",
      "mac app store screenshot requirements",
      "macbook app screenshots",
      "2880x1800 screenshot",
    ],
  },
  {
    slug: "iphone-simulator-screenshots",
    title: "How to Take iPhone Simulator Screenshots (xcrun simctl)",
    description:
      "Capture App Store screenshots from the iOS Simulator with xcrun simctl: native-resolution captures, a clean 9:41 status bar, and automation across devices.",
    date: "2026-06-18",
    readTime: "8 min read",
    category: "Guide",
    keywords: [
      "iphone simulator screenshots",
      "xcrun simctl screenshot",
      "ios simulator screenshot",
      "automate app store screenshots",
      "simctl io screenshot",
      "capture simulator screenshots",
    ],
  },
  {
    slug: "submit-app-to-app-store",
    title: "How to Submit an App to the App Store: Step-by-Step (2026)",
    description:
      "A 2026 step-by-step for submitting an app to the App Store: developer account, App Store Connect record, build upload, metadata, review, release.",
    date: "2026-06-18",
    readTime: "10 min read",
    category: "Guide",
    keywords: [
      "how to submit an app to the app store",
      "app store submission",
      "publish app to app store",
      "app store connect submission",
      "submit ios app",
      "app review process",
    ],
  },
  {
    slug: "how-many-app-store-screenshots",
    title: "How Many Screenshots for the App Store and Google Play?",
    description:
      "How many screenshots the App Store and Google Play allow, the minimums required, and how many you should actually use for the best conversion.",
    date: "2026-06-18",
    readTime: "7 min read",
    category: "Guide",
    keywords: [
      "how many app store screenshots",
      "number of app store screenshots",
      "how many screenshots google play",
      "app store screenshot limit",
      "minimum app store screenshots",
      "app store screenshot count",
    ],
  },
  {
    slug: "screenshot-generator-vs-figma-vs-photoshop",
    title: "Screenshot Generator vs Figma vs Photoshop: Which to Use",
    description:
      "Making App Store screenshots with a dedicated generator, Figma, or Photoshop — and when each workflow wins on speed, scale, and creative control.",
    date: "2026-06-18",
    readTime: "8 min read",
    category: "Comparison",
    keywords: [
      "app store screenshot generator vs figma",
      "screenshot tool comparison",
      "figma vs photoshop app screenshots",
      "best way to make app store screenshots",
      "app screenshot workflow",
      "screenshot generator vs figma",
    ],
  },
  {
    slug: "localize-screenshots-japan-china-germany",
    title: "Localizing App Store Screenshots: Japan, China, Germany",
    description:
      "Localizing App Store and Google Play screenshots for Japan, China, and Germany: text density, the China storefront, and German text expansion.",
    date: "2026-06-18",
    readTime: "8 min read",
    category: "Guide",
    keywords: [
      "localize app store screenshots japan",
      "app store china screenshots",
      "german app store screenshots",
      "app localization markets",
      "localized screenshots asia",
      "app store japan localization",
    ],
  },
  {
    slug: "app-store-app-preview-video-specs",
    title: "App Preview Specifications (2026): Size, Length and Format",
    description:
      "App Store app preview specs: 886×1920 for iPhone, 1200×1600 for iPad, 15 to 30 seconds, 30 fps, 500 MB, H.264 or ProRes. With steps to record and upload.",
    date: "2026-06-18",
    dateModified: "2026-12-30",
    readTime: "9 min read",
    category: "Reference",
    keywords: [
      "app preview video",
      "App Store app preview",
      "app preview video specs",
      "app preview video size",
      "how to make an app preview video",
      "app preview poster frame",
      "App Store video requirements",
    ],
  },
  {
    slug: "device-mockup-generator-app-screenshots",
    title: "Device Mockup Generator: Free Frames for App Screenshots",
    description:
      "How to wrap app screenshots in realistic device frames — iPhone, iPad, MacBook, and Android — plus free frame sources and export tips.",
    date: "2026-06-18",
    dateModified: "2026-10-26",
    readTime: "9 min read",
    category: "Guide",
    keywords: [
      "device mockup generator",
      "iphone mockup",
      "app screenshot mockup",
      "device frame generator",
      "free device frames",
      "ipad mockup",
      "android phone mockup",
      "app store mockup",
      "iphone duo mockup",
      "iphone 18 pro mockup",
    ],
  },
  {
    slug: "app-store-optimization-aso-guide",
    title: "App Store Optimization (ASO) for Indie Developers 2026",
    description:
      "A practical 2026 ASO guide for indie developers: app name, subtitle, keywords, screenshots, localization, ratings, and what actually moves installs.",
    date: "2026-06-18",
    readTime: "11 min read",
    category: "Guide",
    keywords: [
      "app store optimization",
      "ASO",
      "ASO guide",
      "app store optimization 2026",
      "ASO for indie developers",
      "improve app store ranking",
      "app store keywords",
      "app store conversion rate",
    ],
  },
  {
    slug: "app-icon-sizes-design-guidelines",
    title: "App Store Icon Size and Guidelines (Plus Google Play)",
    description:
      "App Store icon size: 1024 × 1024 px, square and opaque. Google Play: 512 × 512 px. Icon Composer and iOS 26 rules, Android layers, and the alpha channel fix.",
    date: "2026-06-18",
    dateModified: "2026-12-30",
    readTime: "9 min read",
    category: "Reference",
    keywords: [
      "app store icon size",
      "app store icon guidelines",
      "app icon size",
      "google play icon size",
      "icon composer",
      "invalid large app icon",
    ],
  },
  {
    slug: "app-store-screenshot-examples",
    title: "App Store Screenshot Examples: 25 Real Apps with Pictures",
    description:
      "See the first three App Store screenshots of 25 top apps, from Instagram to Duolingo, with what each set shows first and what you can use for your app.",
    date: "2026-06-17",
    dateModified: "2026-12-30",
    readTime: "12 min read",
    category: "Guide",
    keywords: [
      "App Store screenshot examples",
      "ASO screenshot examples",
      "app screenshot examples",
      "App Store screenshots inspiration",
      "iOS app screenshot examples",
      "app store screenshot design examples",
      "mobile app screenshot examples",
    ],
  },
  {
    slug: "google-play-feature-graphic-size-template-examples",
    title: "Google Play Feature Graphic Size, Template, and Examples",
    description:
      "The current Google Play feature graphic size, file requirements, layout template, design rules, and example patterns for app and game listings.",
    date: "2026-06-17",
    readTime: "8 min read",
    category: "Reference",
    keywords: [
      "Google Play feature graphic size",
      "Google Play ASO graphics",
      "Google Play feature graphic template",
      "Google Play feature graphic examples",
      "feature graphic Play Store",
      "Google Play graphics requirements",
    ],
  },
  {
    slug: "app-store-screenshots-rejected-fix",
    title: "Why App Store Screenshots Get Rejected and How to Fix Them",
    description:
      "The common screenshot and metadata problems that trigger App Store rejection, based on Apple guidelines, plus a practical fix checklist.",
    date: "2026-06-17",
    readTime: "9 min read",
    category: "Guide",
    keywords: [
      "App Store screenshots rejected",
      "ASO screenshot rejection",
      "App Store metadata rejected screenshots",
      "Apple screenshot rejection",
      "App Review screenshot rejection",
      "fix App Store screenshot rejection",
    ],
  },
  {
    slug: "google-play-screenshot-rejected-fix",
    title: "Why Google Play Screenshots Get Rejected and How to Fix Them",
    description:
      "A policy-based checklist for fixing rejected Google Play screenshots, preview assets, metadata issues, and device-specific screenshot problems.",
    date: "2026-06-17",
    dateModified: "2026-12-27",
    readTime: "9 min read",
    category: "Guide",
    keywords: [
      "Google Play screenshot rejected",
      "Google Play ASO rejection",
      "Google Play screenshots rejected",
      "Google Play metadata policy screenshots",
      "Play Store screenshot rejection",
      "fix Google Play screenshot rejection",
    ],
  },
  {
    slug: "app-store-screenshot-order",
    title: "App Store Screenshot Order: What to Put First",
    description:
      "An ASO ordering framework for App Store screenshots, including how search results, app previews, and the first images affect your listing.",
    date: "2026-06-17",
    readTime: "8 min read",
    category: "Guide",
    keywords: [
      "App Store screenshot order",
      "ASO screenshot order",
      "first 3 App Store screenshots",
      "App Store first screenshots",
      "App Store screenshot sequence",
      "how to order app screenshots",
    ],
  },
  {
    slug: "app-store-screenshot-copywriting-examples",
    title: "App Store Screenshot Text: 50 ASO Caption Examples",
    description:
      "A practical ASO copywriting guide for App Store screenshot captions, with fact-checked policy notes and 50 reusable headline examples.",
    date: "2026-06-17",
    readTime: "10 min read",
    category: "Guide",
    keywords: [
      "App Store screenshot text",
      "ASO screenshot copy",
      "app screenshot captions",
      "App Store screenshot copywriting",
      "app screenshot headline examples",
      "App Store screenshot caption examples",
    ],
  },
  {
    slug: "app-store-screenshot-mistakes",
    title: "App Store Screenshot Mistakes: 15 Issues That Hurt Installs",
    description:
      "Common ASO screenshot mistakes that weaken conversion, create review risk, or make your App Store product page harder to understand.",
    date: "2026-06-17",
    readTime: "9 min read",
    category: "Guide",
    keywords: [
      "App Store screenshot mistakes",
      "ASO screenshot mistakes",
      "app screenshot mistakes",
      "bad App Store screenshots",
      "App Store screenshot best practices",
      "app store conversion mistakes",
    ],
  },
  {
    slug: "iphone-ipad-app-store-screenshots",
    title: "iPhone and iPad App Store Screenshots: Which Sets You Need",
    description:
      "Which iPhone and iPad screenshot sets your app needs, what “You must upload a screenshot for…” means, and when the iPad set needs its own design.",
    date: "2026-06-17",
    dateModified: "2026-12-30",
    readTime: "7 min read",
    category: "Reference",
    keywords: [
      "iphone and ipad app store screenshots",
      "ipad app store screenshots",
      "do i need ipad screenshots",
      "you must upload a screenshot for iphone with dynamic island",
    ],
  },
  {
    slug: "google-play-store-listing-graphics-checklist",
    title: "Google Play Store Listing Graphics Checklist",
    description:
      "A fact-checked Google Play ASO checklist for app icons, feature graphics, screenshots, preview videos, alt text, and policy risks.",
    date: "2026-06-17",
    readTime: "10 min read",
    category: "Reference",
    keywords: [
      "Google Play store listing graphics",
      "Google Play ASO checklist",
      "Google Play graphics checklist",
      "Google Play app icon feature graphic screenshots",
      "Google Play preview assets",
      "Play Store listing graphics requirements",
    ],
  },
  {
    slug: "seasonal-app-store-screenshots",
    title: "Seasonal App Store Screenshots: When and How to Update Them",
    description:
      "How to plan seasonal ASO screenshot updates for App Store and Google Play without outdated claims, review timing issues, or stale listings.",
    date: "2026-06-17",
    readTime: "9 min read",
    category: "Guide",
    keywords: [
      "seasonal App Store screenshots",
      "seasonal ASO screenshots",
      "holiday app screenshots",
      "holiday app store screenshots",
      "update App Store screenshots",
      "seasonal Google Play screenshots",
    ],
  },
  {
    slug: "app-store-screenshot-localization-guide",
    title: "App Store Screenshot Localization Guide (2026)",
    description:
      "Learn how to localize App Store screenshots for more markets: languages, copy, RTL layouts, device sizes, App Store Connect upload, and repeatable exports.",
    date: "2026-06-13",
    readTime: "10 min read",
    category: "Guide",
    keywords: [
      "App Store screenshot localization",
      "localize App Store screenshots",
      "localized app screenshots",
      "App Store localization",
      "ASO localization",
      "app screenshot localization",
      "localized screenshots App Store Connect",
      "app store screenshot translation",
    ],
  },
  {
    slug: "popular-figma-templates-app-store-screenshots-device-mockups",
    title: "Figma Templates for App Store Screenshots and Mockups",
    description:
      "A practical shortlist of Figma templates and device mockup kits for App Store screenshots, plus when to move from Figma to a dedicated Screenshot Bro workflow.",
    date: "2026-05-28",
    dateModified: "2026-09-26",
    readTime: "9 min read",
    category: "Guide",
    keywords: [
      "Figma app store screenshot templates",
      "Figma device mockups",
      "iPhone mockup Figma",
      "App Store screenshot template Figma",
      "Google Play screenshot template Figma",
      "device mockup templates",
      "app screenshot mockups",
    ],
  },
  {
    slug: "app-store-screenshot-designers-creators-to-follow",
    title: "Cool App Store Screenshot Designers and Creators to Follow",
    description:
      "A practical follow list for indie developers looking for App Store screenshot design inspiration, ASO creative teardown accounts, and better visual references.",
    date: "2026-05-28",
    dateModified: "2026-09-26",
    readTime: "8 min read",
    category: "Guide",
    keywords: [
      "App Store screenshot designers",
      "App Store screenshot inspiration",
      "ASO creators",
      "app screenshot design",
      "app store screenshots",
      "app store screenshot examples",
      "mobile app marketing design",
    ],
  },
  {
    slug: "google-play-screenshot-sizes-requirements",
    title: "Google Play Store Screenshot Sizes and Requirements",
    description:
      "Play Store screenshot size: 1080 × 1920 px for phones. The rules for tablets, foldables, Chromebooks, Wear OS, TV and XR, and for store recommendations.",
    date: "2026-05-17",
    dateModified: "2026-12-30",
    readTime: "8 min read",
    category: "Reference",
    keywords: [
      "play store screenshot size",
      "google play screenshot size",
      "google play screenshot requirements",
      "google play foldable screenshots",
      "google play tablet screenshot size",
    ],
  },
  {
    slug: "ab-test-app-store-screenshots",
    title: "How to A/B Test App Store and Google Play Screenshots",
    description:
      "How to test app screenshots with Apple Product Page Optimization and Google Play Store Listing Experiments, plus what to test first.",
    date: "2026-05-17",
    readTime: "9 min read",
    category: "Guide",
    keywords: [
      "A/B test app store screenshots",
      "App Store screenshot testing",
      "Product Page Optimization screenshots",
      "Google Play Store Listing Experiments",
      "app store conversion rate optimization",
      "ASO screenshot testing",
    ],
  },
  {
    slug: "custom-product-pages-app-store-screenshots",
    title: "Custom Product Pages: App Store Screenshots for Campaigns",
    description:
      "Use App Store custom product pages to create campaign-specific screenshot sets for Apple Ads, seasonal launches, and more.",
    date: "2026-05-17",
    readTime: "8 min read",
    category: "Guide",
    keywords: [
      "custom product pages",
      "App Store custom product pages",
      "custom product page screenshots",
      "Apple Ads screenshots",
      "App Store screenshots for campaigns",
      "ASO landing pages",
    ],
  },
  {
    slug: "design-app-store-screenshots-in-figma",
    title: "How to Design App Store Screenshots in Figma",
    description:
      "A practical Figma tutorial for designing App Store screenshots: file setup, device frames, reusable components, localization, and export.",
    date: "2026-05-17",
    dateModified: "2026-09-26",
    readTime: "11 min read",
    category: "Guide",
    keywords: [
      "how to design app store screenshots in Figma",
      "Figma app store screenshots",
      "app store screenshot design",
      "app store screenshot template",
      "app screenshot maker",
      "app store screenshots",
      "Figma alternative for app screenshots",
    ],
  },
  {
    slug: "best-app-store-screenshot-tools",
    title: "Best App Store Screenshot Tools for Indie Developers",
    description:
      "Compare Screenshot Bro with AppScreens, AppLaunchpad, Rotato, Placeit, Figma, and other tools for App Store and Google Play screenshots.",
    date: "2026-05-17",
    dateModified: "2026-09-26",
    readTime: "12 min read",
    category: "Guide",
    keywords: [
      "app store screenshot tool",
      "app store screenshot generator",
      "google play screenshot generator",
      "app screenshot maker",
      "app store screenshots",
      "app screenshots for indie developers",
      "Figma alternative for app screenshots",
      "AppScreens alternative",
      "Rotato alternative for app screenshots",
    ],
  },
  {
    slug: "make-and-ship-screenshots-with-fastlane",
    title: "Fastlane: Make and Ship App Store Screenshots (2026 Guide)",
    description:
      "End-to-end fastlane screenshot pipeline for iOS in 2026: snapshot, frameit, and deliver — with Fastfile, Deliverfile, and a GitHub Actions workflow.",
    date: "2026-04-30",
    dateModified: "2026-10-19",
    readTime: "15 min read",
    category: "Guide",
  },
  {
    slug: "upload-screenshots-to-app-store-connect",
    title: "How to Upload Screenshots to App Store Connect (2026 Guide)",
    description:
      "Four ways to upload App Store screenshots: the web uploader, Transporter, fastlane, the App Store Connect API, and a Mac, iPad and iPhone app workflow.",
    date: "2026-04-20",
    dateModified: "2026-09-26",
    readTime: "10 min read",
    category: "Guide",
  },
  {
    slug: "screenshot-sizes-app-store-google-play",
    title: "App Store vs Google Play Screenshots: One Set for Both",
    description:
      "Can you upload App Store screenshots to Google Play? See which iPhone and iPad sizes Google accepts, the rules that differ, and how to adapt one design.",
    date: "2026-04-18",
    dateModified: "2026-12-30",
    readTime: "7 min read",
    category: "Reference",
    keywords: [
      "app store vs google play screenshots",
      "same screenshots for app store and google play",
      "ios screenshots on google play",
      "convert app store screenshots to google play",
    ],
  },
  {
    slug: "app-store-screenshot-sizes",
    title: "App Store Screenshot Sizes: Every iPhone, iPad and Mac Size",
    description:
      "App Store screenshot sizes for every display: 1206 × 2622 and 1320 × 2868 for iPhone, 2064 × 2752 for iPad, plus Mac, Watch, TV, and which are required.",
    date: "2026-04-08",
    dateModified: "2026-12-30",
    readTime: "8 min read",
    category: "Reference",
    keywords: [
      "app store screenshot sizes",
      "app store screenshot size",
      "app store connect screenshot sizes",
      "app store screenshot dimensions",
      "app store screenshot requirements",
    ],
  },
  {
    slug: "screenshots-that-convert",
    title: "How to Design App Store Screenshots That Actually Convert",
    description:
      "Learn the layout patterns, copy formulas, and design principles that help turn App Store visitors into downloads.",
    date: "2026-03-28",
    readTime: "8 min read",
    category: "Guide",
  },
  {
    slug: "localize-app-store-screenshots",
    title: "Localizing App Store Screenshots Without Losing Your Mind",
    description:
      "Supporting multiple languages on the App Store means multiplying your screenshot workload. Here's how to set up a system that scales.",
    date: "2026-03-15",
    readTime: "6 min read",
    category: "Guide",
  },
];

const BLOG_SLUGS = new Set(BLOG_POSTS.map((post) => post.slug));

// Post URLs that never existed here but keep drawing search impressions
// (mistyped or scraped links). Each 301s to the post it was clearly meant for.
const LEGACY_BLOG_SLUGS = new Map<string, string>([
  ["design-app-store-screenshots-in-end-figma", "design-app-store-screenshots-in-figma"],
]);

// Medium-style slugs end in a 12-hex-digit post id: <slug>-e453228ad1f6.
const MEDIUM_ID_SUFFIX = /-[0-9a-f]{12}$/;

/**
 * The live post slug a /blog/<slug> URL should land on: the slug itself when it
 * is a post, its mapped replacement when it is a known legacy slug, or the slug
 * minus a Medium-style id suffix when that names a post. Null otherwise (404).
 */
export function canonicalBlogSlug(slug: string): string | null {
  if (BLOG_SLUGS.has(slug)) return slug;
  const legacy = LEGACY_BLOG_SLUGS.get(slug);
  if (legacy) return legacy;
  const stripped = slug.replace(MEDIUM_ID_SUFFIX, "");
  return stripped !== slug && BLOG_SLUGS.has(stripped) ? stripped : null;
}
