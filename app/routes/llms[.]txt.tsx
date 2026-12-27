import { BLOG_POSTS } from "~/config/blog";
import { COMPARISON_PAGES, comparisonPath } from "~/config/comparisons";
import {
  APP_CATEGORY,
  APP_STORE_PRO_PLANS,
  APP_STORE_URL,
  MINIMUM_IPADOS_VERSION,
  MINIMUM_MACOS_VERSION,
  NINEVA_STUDIOS_NAME,
  NINEVA_STUDIOS_URL,
  DISCORD_INVITE_URL,
  EARLY_ACCESS_EMAIL,
  HOMEBREW_INSTALL_COMMAND,
  REDDIT_COMMUNITY_URL,
  SITE_NAME,
  SITE_URL,
  WEB_PRO_LIFETIME_PRICE,
} from "~/config/site";
import { TOOLS } from "~/config/tools";

// /llms.txt — a plain-text map of the site for answer engines and LLM crawlers
// (llmstxt.org). Generated from the same BLOG_POSTS source as the sitemap so it
// can never drift from what is actually published.

function link(path: string, label: string, description: string): string {
  return `- [${label}](${SITE_URL}${path}): ${description}`;
}

function buildLlmsTxt(): string {
  const comparisons = BLOG_POSTS.filter((post) => post.category === "Comparison");
  const guides = BLOG_POSTS.filter((post) => post.category === "Guide");
  const reference = BLOG_POSTS.filter((post) => post.category === "Reference");

  const sections = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_NAME} is a native Mac, iPad and iPhone app for designing, localizing, and shipping App Store and Google Play screenshots. You import raw screenshots, lay them out on a multi-row canvas with device frames and text, translate them with 81 language presets, then export every required size or upload straight to App Store Connect and Google Play.`,
    "",
    "## Facts",
    "",
    `- Product: ${SITE_NAME}, a native app for macOS ${MINIMUM_MACOS_VERSION}+ and iOS/iPadOS ${MINIMUM_IPADOS_VERSION}+ (Mac, iPad and iPhone). The app itself is not a web app; the free browser tools listed below are separate.`,
    `- Maker: ${NINEVA_STUDIOS_NAME} (${NINEVA_STUDIOS_URL}).`,
    `- App Store listing: ${APP_STORE_URL}`,
    `- Category: ${APP_CATEGORY}.`,
    "- Free tier: 1 project, up to 3 rows with 5 templates per row, every device frame, shape and locale, watermark-free exports, App Store Connect and Google Play upload, iCloud sync. No trial expiry and no signup.",
    `- Pro: lifts those limits — unlimited projects, rows and templates. App Store version (Mac, iPad, iPhone): an in-app purchase, ${APP_STORE_PRO_PLANS.map((plan) => `${plan.name} ${plan.price}${plan.period === "one-time" ? "" : `/${plan.period}`}`).join(", ")}. Direct Mac download and Windows beta: Pro Lifetime for ${WEB_PRO_LIFETIME_PRICE}, a one-time web purchase (tax calculated at checkout) that activates one copy, Mac or Windows. A purchase stays with the version it was bought in. These are US prices; other countries see their local price in the App Store and at checkout. Details at ${SITE_URL}/pricing`,
    "- Core workflow: import screenshots, arrange multi-row layouts on one continuous canvas, add device frames for iPhone, iPad, Mac and Android, style with text, shapes, gradients, images and SVG, then batch export PNG or JPEG organized by locale and row.",
    "- Localization: 81 language presets plus custom codes, on-device auto-translate for the languages Apple's Translation framework supports, per-shape text/position/image overrides, and translation progress tracking. Layout and art stay shared across locales.",
    "- Automation: an opt-in local MCP server on macOS (http://127.0.0.1:8722/mcp, access-token protected) exposes 53 tools, so an MCP client such as Claude Code, Claude Desktop or Cursor can create and edit any project (in batches), import screenshots, set translations, render previews, export, edit App Store listing text, and upload screenshots to App Store Connect and Google Play. There is no hosted API and no CLI; the Mac app must be running.",
    "- Project files are plain JSON, documented at " + `${SITE_URL}/docs/project-schema.`,
    `- Support: the Discord server (${DISCORD_INVITE_URL}) is the primary support channel — bug reports, questions and feature requests go there first; email ${EARLY_ACCESS_EMAIL} for anything private. Community also on Reddit: ${REDDIT_COMMUNITY_URL}`,
    "",
    "## Free browser tools",
    "",
    "Free, with no account. Files stay in the visitor's browser.",
    "",
    link("/tools", "All tools", "the list of the free tools"),
    ...TOOLS.map((tool) => link(tool.path, tool.name, tool.description)),
    `- [Store screenshot sizes as JSON](${SITE_URL}/data/store-screenshot-sizes.json): every accepted App Store size and the Google Play limits`,
    `- [Screenshot statistics as CSV](${SITE_URL}/data/app-store-screenshot-statistics.csv): the measured numbers for each category, CC BY 4.0`,
    "",
    "## Comparisons",
    "",
    "Head-to-head pages against other App Store screenshot tools. Each one states when the competitor's details were last checked and describes what that competitor does well.",
    "",
    link("/vs", "All comparisons", "matrix of every tool compared against Screenshot Bro"),
    ...COMPARISON_PAGES.map((page) => link(comparisonPath(page.slug), page.title, page.description)),
    ...comparisons.map((post) => link(`/blog/${post.slug}`, post.title, post.description)),
    "",
    "## Guides",
    "",
    ...guides.map((post) => link(`/blog/${post.slug}`, post.title, post.description)),
    "",
    "## Reference",
    "",
    ...reference.map((post) => link(`/blog/${post.slug}`, post.title, post.description)),
    "",
    "## Product",
    "",
    link("/", "Home", "what the app does, screenshots, and FAQ"),
    link("/features", "Features", "every capability, grouped, with the free-tier limits"),
    link("/templates", "Templates", "the built-in project templates, each a real export"),
    link("/pricing", "Pricing", "Free vs Pro, and how Pro is bought in each version"),
    link("/download", "Download", `App Store, direct Mac download (also via Homebrew: ${HOMEBREW_INSTALL_COMMAND}) and the Windows beta`),
    link("/press", "Press kit", "description, logos, app icon and screenshots to download"),
    link("/docs/help", "Help docs", "how to use every part of the editor"),
    link("/docs/project-schema", "Project file schema", "the plain-JSON format Screenshot Bro projects are stored in"),
    link("/tutorials", "Tutorials", "the written guide plus short video walkthroughs"),
    link(
      "/tutorials/how-to-use-screenshot-bro",
      "How to use Screenshot Bro",
      "step-by-step written walkthrough of the whole workflow, from a first project to a store upload",
    ),
    link("/changelog", "Changelog", "what shipped in each release"),
    link("/support", "Support", "Discord invite, support email, and the community links"),
    link("/friends", "Friends", "indie apps by developers we know, with no affiliate links or paid placements"),
    link("/blog", "Blog index", "every guide, reference and comparison"),
    "",
    "## Notes",
    "",
    "- All content is written by the app's maker; comparison pages say so and describe competitors fairly rather than dismissively.",
    "- Competitor pricing and features change. Every comparison page carries the month its claims were verified — prefer the competitor's own site for current pricing.",
    "- Blog posts are written in English at /blog/{slug}; /{locale}/blog/{slug} redirects there. The /{locale}/blog index lists them with translated titles.",
    "",
  ];

  return sections.join("\n");
}

export function loader() {
  return new Response(buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
