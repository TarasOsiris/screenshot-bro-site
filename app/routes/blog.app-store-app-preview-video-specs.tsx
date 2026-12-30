import type { Route } from "./+types/blog.app-store-app-preview-video-specs";
import { BlogArticleShell } from "~/components/BlogArticleShell";
import { buildBlogPostLinks, buildBlogPostMeta } from "~/config/blog-seo";
import { type LocaleCode } from "~/config/localization";
import { useLoaderData } from "react-router";

const SLUG = "app-store-app-preview-video-specs";

const VIDEO_SPECS = [
  {
    device: "iPhone Duo (inner and outer displays)",
    resolution: "886 × 1920 (portrait) or 1920 × 886 (landscape)",
    note: "The same frame as other iPhones. It does not follow the shape of the Duo screens.",
  },
  {
    device: "iPhone 6.9\" (iPhone 18 Pro Max, 17 Pro Max, Air, 16 Pro Max)",
    resolution: "886 × 1920 (portrait) or 1920 × 886 (landscape)",
    note: "The largest uploadable iPhone class; start here.",
  },
  {
    device: "iPhone 6.5\" (older Plus / Pro Max)",
    resolution: "886 × 1920 (portrait) or 1920 × 886 (landscape)",
    note: "Scaled from your 6.9-inch preview if you skip it.",
  },
  {
    device: "iPhone 6.3\" and 6.1\" (iPhone 18 Pro, 17 Pro, 17, 17e)",
    resolution: "886 × 1920 (portrait) or 1920 × 886 (landscape)",
    note: "Scaled from your 6.5-inch preview if you skip it.",
  },
  {
    device: "iPad 13\" and 11\"",
    resolution: "1200 × 1600 (portrait) or 1600 × 1200 (landscape)",
    note: "The same frame for both classes.",
  },
  {
    device: "iPhone 5.5\" (Home button, Plus models)",
    resolution: "1080 × 1920 (portrait) or 1920 × 1080 (landscape)",
    note: "Only for a special version. Apple scales a larger preview if you skip it.",
  },
  {
    device: "iPhone 4.7\" (iPhone SE, 8, 7, 6s)",
    resolution: "750 × 1334 (portrait) or 1334 × 750 (landscape)",
    note: "Only for a special version. Apple scales a larger preview if you skip it.",
  },
  {
    device: "Mac",
    resolution: "1920 × 1080 (landscape only)",
    note: "Mac previews are widescreen, not device-shaped.",
  },
] as const;

const FILE_SPECS = [
  { item: "Length", h264: "15 to 30 seconds", prores: "15 to 30 seconds" },
  { item: "Maximum file size", h264: "500 MB", prores: "500 MB" },
  { item: "File type", h264: ".mov, .m4v or .mp4", prores: ".mov" },
  { item: "Frame rate", h264: "30 fps or less", prores: "30 fps or less" },
  { item: "Bit rate", h264: "10 to 12 Mbps", prores: "About 220 Mbps (variable)" },
  { item: "Video", h264: "Progressive, up to High Profile Level 4.0", prores: "Progressive, no external references" },
  { item: "Audio", h264: "Stereo, AAC 256 kbps", prores: "Stereo, PCM or AAC 256 kbps" },
  { item: "Sample rate", h264: "44.1 or 48 kHz", prores: "44.1 or 48 kHz" },
] as const;

// Posts are written in English only. /{locale}/blog/<slug> 301s to this URL
// (routes/blog.locale-redirect.tsx), so the page always renders as "en".
export async function loader() {
  return { locale: "en" as LocaleCode };
}

export const meta: Route.MetaFunction = ({ matches }) =>
  buildBlogPostMeta(SLUG, matches);

export const links: Route.LinksFunction = () => buildBlogPostLinks(SLUG);

export default function BlogPost() {
  const { locale } = useLoaderData<typeof loader>();

  return (
    <BlogArticleShell
      slug={SLUG}
      locale={locale}
      tldr="An App Store app preview is a video of 15 to 30 seconds, at 30 fps or less, and not larger than 500 MB. For every iPhone from 6.1-inch up, iPhone Duo included, the size is 886 × 1920 px in portrait or 1920 × 886 px in landscape. For iPad it is 1200 × 1600 px, and for Mac 1920 × 1080 px. Use H.264 (.mov, .m4v or .mp4) or ProRes 422 HQ (.mov) with stereo sound. App previews are optional. You can add up to three for each device size and language."
      ctaMessage="Design the screenshots that sit beside your app preview — every device size, every locale — in Screenshot Bro."
      seoLinks={[
        {
          href: "/blog/upload-screenshots-to-app-store-connect",
          label: "Upload to App Store Connect",
          description: "the same upload flow handles your preview poster screenshots.",
        },
        {
          href: "/blog/app-store-screenshot-sizes",
          label: "App Store screenshot sizes",
          description: "match your preview to the screenshot set for each device.",
        },
        {
          href: "/blog/app-store-screenshots-rejected-fix",
          label: "Why screenshots get rejected",
          description: "many preview rejections share the same metadata causes.",
        },
      ]}
      faqs={[
        {
          question: "How long can an App Store app preview be?",
          answer:
            "Apple requires app previews to be between 15 and 30 seconds. App Store Connect does not take a shorter or a longer video.",
        },
        {
          question: "How many app previews can I upload?",
          answer:
            "Up to three for each supported device size and language. On iPhone, iPad, Mac and Apple TV they always appear before your screenshots, also if you change the order in App Store Connect.",
        },
        {
          question: "Why is my app preview not next to my screenshots?",
          answer:
            "Its aspect ratio is different from your screenshots. Apple then moves the preview to the section “A Closer Look” on your product page. If your screenshots are in portrait, upload a portrait preview.",
        },
        {
          question: "Do I need a separate app preview for every device size?",
          answer:
            "No. App previews are optional, and Apple scales one preview to the smaller sizes of the same device family. If you want a preview on iPhone, make one at 886 × 1920 or 1920 × 886 for the largest iPhone. An iPad preview and a Mac preview have other sizes, so make them only if you want a video there.",
        },
        {
          question: "What is the poster frame?",
          answer:
            "The poster frame is the still image that people see before the video plays. The default is the frame at 5 seconds. You can change it in App Store Connect. Choose a frame that reads clearly on its own, because many users see only the poster, not the playing video.",
        },
        {
          question: "Can I capture an app preview in the iOS Simulator?",
          answer:
            "Apple's guidance is that previews should be captured from a real device for the most authentic result, but a clean Simulator recording at the correct resolution is widely used. Either way the footage must come from your actual app UI, not animated marketing mockups.",
        },
      ]}
    >
      <p>
        Screenshots and app preview videos are the two visual assets that decide
        whether a visitor to your App Store listing taps Get. Screenshots get
        most of the attention, but the app preview is the only asset that shows
        your app actually moving — and it autoplays on the product page. This
        guide covers the 2026 App Store app preview specs and how to make one
        that passes review.
      </p>
      <p>
        Spec numbers below reflect Apple&apos;s published requirements at the time
        of writing (checked December 30, 2026). Always confirm against Apple&apos;s
        current{" "}
        <a
          href="https://developer.apple.com/help/app-store-connect/reference/app-information/app-preview-specifications"
          target="_blank"
          rel="noopener noreferrer"
        >
          app preview specifications
        </a>{" "}
        before you export, because Apple updates accepted resolutions as new
        devices ship.
      </p>

      <h2>2026 App Preview Specs</h2>
      <h3>File format, length and bit rate</h3>
      <table>
        <thead>
          <tr>
            <th>Setting</th>
            <th>H.264</th>
            <th>ProRes 422 (HQ only)</th>
          </tr>
        </thead>
        <tbody>
          {FILE_SPECS.map((row) => (
            <tr key={row.item}>
              <td>{row.item}</td>
              <td>{row.h264}</td>
              <td>{row.prores}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        H.264 is the right choice for almost everybody. At 220 Mbps, 30 seconds
        of ProRes is about 825 MB, so a full-length preview does not fit in the
        500 MB limit. At 12 Mbps, 30 seconds of H.264 is about 45 MB. After the
        upload, Apple needs up to 24 hours to process the video.
      </p>

      <h3>Size for each device</h3>
      <table>
        <thead>
          <tr>
            <th>Display</th>
            <th>Accepted resolution</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {VIDEO_SPECS.map((spec) => (
            <tr key={spec.device}>
              <td>{spec.device}</td>
              <td>{spec.resolution}</td>
              <td>{spec.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Every iPhone class from 6.1-inch up takes the same 886 × 1920 frame,
        including iPhone 18 Pro, 18 Pro Max, and both iPhone Duo displays. Apple also lists
        each device&apos;s native resolution, but those are not upload sizes:
        a screen recording at 1320 × 2868 has to be scaled to 886 × 1920
        before App Store Connect will take it. A new phone rarely means a new
        preview; the 18 Pro models slot into the existing 6.3-inch and 6.9-inch
        families, and the Duo uses the same frame.
      </p>

      <h2>App Preview vs Screenshots</h2>
      <p>
        A screenshot is a still image; an app preview is a 15–30 second video.
        Apple shows up to three app previews per localization, and they appear
        before your screenshots in the gallery. When a preview exists, it can
        autoplay (muted) in search results and on the product page, which means
        the first few seconds carry the same weight as your first screenshot.
      </p>
      <p>
        Like screenshots, previews must be captured from your app&apos;s real UI.
        Apple rejects previews that are mostly marketing animation, narration
        over stock footage, or content that does not represent the actual app
        experience.
      </p>

      <h2>Where the Preview Appears and Why the Poster Frame Matters</h2>
      <p>
        On the product page, the preview sits in the first gallery slot and can
        autoplay without sound. In search results, an autoplaying preview can
        replace your leading screenshots. But many impressions never reach the
        play state — users scroll past, or autoplay is disabled by connection or
        settings — so the still <strong>poster frame</strong> you select in App
        Store Connect is effectively your first screenshot. Pick a frame that
        communicates the core benefit on its own.
      </p>

      <h2>How to Record an App Preview</h2>
      <ol>
        <li>
          <strong>Script the 15–30 seconds.</strong> Open on the core job, show
          two or three key actions, end on the payoff. Treat it like your
          screenshot sequence in motion.
        </li>
        <li>
          <strong>Capture clean footage.</strong> Record from a real device via
          QuickTime screen recording, or from the iOS Simulator at the correct
          resolution. Keep the status bar tidy and avoid personal data.
        </li>
        <li>
          <strong>Edit to spec.</strong> Trim to length, keep 30 fps, and export
          H.264 at the target resolution. You can add brief text overlays, but
          the underlying footage must be your real app. Need captions on your
          app preview? Previews autoplay muted, so captions are what carry a
          voice-over.{" "}
          <a href="https://captionsbro.app/" target="_blank" rel="noopener">
            Captions Bro
          </a>
          , our iPhone video editor, generates them with on-device
          AI.
        </li>
        <li>
          <strong>Choose the poster frame.</strong> In App Store Connect, set a
          poster frame that reads well as a still.
        </li>
      </ol>

      <h2>Upload and Common Rejection Reasons</h2>
      <p>
        App previews upload through the same App Store Connect media flow as
        screenshots. The most common review problems are: the video is shorter
        than 15s or longer than 30s; the resolution does not match an accepted
        size; the content is mostly non-app marketing animation; or it shows
        device frames, hands, or hardware that Apple disallows in the preview
        frame itself. Fix the spec mismatch first, then re-check that every
        second comes from your real UI.
      </p>
      <p>
        Source check: Apple&apos;s{" "}
        <a
          href="https://developer.apple.com/app-store/app-previews/"
          target="_blank"
          rel="noopener noreferrer"
        >
          app previews overview
        </a>{" "}
        and{" "}
        <a
          href="https://developer.apple.com/help/app-store-connect/reference/app-information/app-preview-specifications"
          target="_blank"
          rel="noopener noreferrer"
        >
          preview specifications
        </a>
        .
      </p>
    </BlogArticleShell>
  );
}
