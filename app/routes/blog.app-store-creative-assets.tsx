import { ToolCallout } from "~/components/tools/ToolCallout";
import type { Route } from "./+types/blog.app-store-creative-assets";
import { BlogArticleShell } from "~/components/BlogArticleShell";
import { buildBlogPostLinks, buildBlogPostMeta } from "~/config/blog-seo";
import { type LocaleCode } from "~/config/localization";
import { useLoaderData } from "react-router";

const SLUG = "app-store-creative-assets";

const IMAGE_SIZES = [
  { asset: "Product page header", ratio: "21:9", size: "3840 × 1646", safe: "1646 × 661 (x 1097, y 493)", format: "PNG" },
  { asset: "Search results", ratio: "3:2", size: "1920 × 1280 to 3840 × 2560", safe: "2168 × 1030 (x 836, y 765) at the maximum size", format: "JPEG or PNG" },
  { asset: "Universal asset (header and search results)", ratio: "16:9", size: "5244 × 2950", safe: "1402 × 962 (x 1921, y 660)", format: "PNG" },
  { asset: "In-App Event card", ratio: "16:9", size: "1920 × 1080 to 3840 × 2160", safe: "Not given", format: "JPEG or PNG" },
  { asset: "In-App Event details page", ratio: "9:16", size: "1080 × 1920 to 2160 × 3840", safe: "Not given", format: "JPEG or PNG" },
] as const;

const VIDEO_SIZES = [
  { asset: "Product page header", ratio: "21:9", size: "3840 × 1646" },
  { asset: "Search results", ratio: "3:2", size: "1920 × 1280 to 3840 × 2560" },
  { asset: "In-App Event card", ratio: "16:9", size: "1920 × 1080 to 3840 × 2160" },
  { asset: "In-App Event details page", ratio: "9:16", size: "1080 × 1920 to 2160 × 3840" },
] as const;

const PLACEMENTS = [
  {
    placement: "Product page header",
    where: "The top of your product page",
    fallback: "The page opens on the icon, name and screenshots, as before",
  },
  {
    placement: "Search results",
    where: "App Store search",
    fallback: "Your In-App Events, app previews and screenshots appear",
  },
  {
    placement: "In-App Events",
    where: "The event card and the event details page",
    fallback: "An event needs its own media",
  },
  {
    placement: "Featuring",
    where: "Hero places on the App Store and Games tabs",
    fallback: "Apple decides what to show",
  },
] as const;

const CONTENT_RULES = [
  "No specific pricing, discounts, website URLs or copyright symbols — Apple wants assets that stay relevant globally and do not go stale.",
  "No claims you cannot verify, such as awards or recognition the app has not actually received.",
  "No logos or references to other platforms or marketplaces.",
  "No Apple-designated recognitions — Editor's Choice, App of the Day, Game of the Day, Apple Design Award winner. Apple already shows those next to your app itself.",
  "Every asset must meet a 4+ age rating, even when the app's own rating is higher.",
  "Games may use action imagery but must avoid gore, graphic imagery, and weapons pointed directly at a person or at the viewer.",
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
      tldr="App Store header and search results assets are optional images or videos for iOS 27 and iPadOS 27 or later. The product page header is 21:9 at 3840 × 1646 px (PNG). The search results asset is 3:2, from 1920 × 1280 to 3840 × 2560 px (JPEG or PNG). One universal asset, 16:9 at 5244 × 2950 px (PNG), can fill both places. Keep text and faces in Apple's safe area. Upload the files in App Store Connect under Asset Library, with or without a new app version. If you add no search results asset, up to three of your screenshots appear in search."
      ctaMessage="Redesigning your screenshots for the new App Store layout? Screenshot Bro exports every size at its exact pixel dimensions — free to try."
      ctaHomeLinkLabel="a native App Store screenshot app for Mac"
      seoLinks={[
        {
          href: "/blog/app-store-screenshot-sizes",
          label: "App Store screenshot sizes",
          description:
            "the pixel dimensions Apple still requires for screenshots, device by device.",
        },
        {
          href: "/blog/app-store-screenshots-rejected-fix",
          label: "Why App Store screenshots get rejected",
          description:
            "the metadata rules the new asset guidance restates, and how rejections actually read.",
        },
        {
          href: "/blog/custom-product-pages-app-store-screenshots",
          label: "Custom product pages",
          description:
            "where creative assets can also be used, one variant per campaign.",
        },
        {
          href: "/blog/ab-test-app-store-screenshots",
          label: "A/B testing store screenshots",
          description:
            "product page optimization, which will also test alternative header visuals.",
        },
        {
          href: "/blog/app-store-app-preview-video-specs",
          label: "App preview video specs",
          description:
            "the video rules you already have to meet, and which carry over to video assets.",
        },
      ]}
      faqs={[
        {
          question: "What are App Store creative assets?",
          answer:
            "Creative assets are images or videos Apple shows in places that previously only held your screenshots and app previews: a header at the top of your product page, a dedicated asset in search results, In-App Event media, featuring placements and Apple Ads. Unlike a screenshot, a creative asset does not have to show your UI — Apple's stated purpose is brand, seasonal offers and new content. They appear on iOS 27 and iPadOS 27 and later.",
        },
        {
          question: "Are product page headers required?",
          answer:
            "No. Apple describes creative assets as an opportunity rather than a requirement, and every placement has a documented fallback. If you supply no header, your product page opens the way it does today. If you supply no search result asset, your In-App Events, app previews and screenshots appear in search instead.",
        },
        {
          question: "Do I still need screenshots?",
          answer:
            "Yes, and they are still the asset that does the most work. Screenshots remain required, you can still have up to ten on your product page, and depending on orientation up to three can appear in search results. Skipping the search result creative asset does not remove your app from search — it means your screenshots fill that slot, which is one more reason the first three need to stand alone.",
        },
        {
          question: "What is the Asset Library in App Store Connect?",
          answer:
            "A central place in App Store Connect that holds every approved asset — images, videos, app previews and screenshots — and shows where each one can be used across the App Store. The useful part is timing: you can submit assets for approval on their own rather than only alongside a new app version, so artwork can be cleared in advance. It is also reachable through the App Store Connect API.",
        },
        {
          question: "What size is the App Store product page header?",
          answer:
            "The header image is 21:9 at 3840 × 1646 pixels, as a PNG without transparency. Keep the important content in the safe area of 1646 × 661 pixels, which starts at x 1097 and y 493. A header video has the same size, runs 5 to 30 seconds at 30 or 60 fps, and is a .mov, .m4v or .mp4 file.",
        },
        {
          question: "What size is the App Store search results asset?",
          answer:
            "The search results image is 3:2, from 1920 × 1280 to 3840 × 2560 pixels, as a JPEG or PNG without transparency. At the maximum size, the safe area is 2168 × 1030 pixels and starts at x 836 and y 765. A search results video has the same size range and runs 5 to 30 seconds. People cannot unmute it.",
        },
        {
          question: "Can one image be the header and the search results asset?",
          answer:
            "Yes. Apple calls it the universal asset: a 16:9 PNG of 5244 × 2950 pixels. Its safe area is 1402 × 962 pixels and starts at x 1921 and y 660. It is small in relation to the image, because Apple crops the same file to different shapes.",
        },
        {
          question: "Can I upload a header without a new app version?",
          answer:
            "Yes. Upload it in Asset Library and submit it for review on its own. After approval you can use it in any place that supports it. You can also add it on the version page, together with a new version.",
        },
      ]}
    >
      <p>
        Since{" "}
        <a href="https://developer.apple.com/news/?id=ljpl7kyn">October 5, 2026</a>
        , you can give the App Store its own artwork for the top of your product page
        and for search. Apple calls these files <strong>creative assets</strong>. This
        page has the sizes, the safe areas, the upload steps and the content rules. We
        checked them on December 30, 2026 against Apple&apos;s{" "}
        <a href="https://developer.apple.com/help/app-store-connect/reference/app-information/creative-assets-specifications">
          creative assets specifications
        </a>{" "}
        and its page{" "}
        <a href="https://developer.apple.com/app-store/asset-best-practices/">
          App Store asset best practices and resources
        </a>
        .
      </p>

      <h2>Image Sizes and Safe Areas</h2>
      <table>
        <thead>
          <tr>
            <th>Asset</th>
            <th>Ratio</th>
            <th>Size in pixels</th>
            <th>Safe area in pixels</th>
            <th>File</th>
          </tr>
        </thead>
        <tbody>
          {IMAGE_SIZES.map((row) => (
            <tr key={row.asset}>
              <td>{row.asset}</td>
              <td>{row.ratio}</td>
              <td>{row.size}</td>
              <td>{row.safe}</td>
              <td>{row.format}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Images cannot have an alpha channel or transparency. The x and y values are the
        top left corner of the safe area. Outside it, use only background: Apple crops
        that part on some devices. Look at the header numbers again. The safe area is
        less than half of the width, so a headline that fills the image will not
        survive.
      </p>

      <ToolCallout tool="app-store-header-maker">
        Make the header, the search results asset and the universal asset in your browser. The text stays in Apple's safe area.
      </ToolCallout>

      <h2>Video Sizes</h2>
      <table>
        <thead>
          <tr>
            <th>Asset</th>
            <th>Ratio</th>
            <th>Size in pixels</th>
          </tr>
        </thead>
        <tbody>
          {VIDEO_SIZES.map((row) => (
            <tr key={row.asset}>
              <td>{row.asset}</td>
              <td>{row.ratio}</td>
              <td>{row.size}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        All four take 5 to 30 seconds at 30 or 60 fps, as .mov, .m4v or .mp4. Videos
        start muted and loop. On the product page people can turn the sound on. In
        search results they cannot. Make a video that works in silence, and choose its
        poster frame yourself. These rules are not the rules for{" "}
        <a href="/blog/app-store-app-preview-video-specs">app previews</a>, which start at
        15 seconds and stop at 30 fps.
      </p>

      <h2>One Universal Asset or Two Files?</h2>
      <p>
        The universal asset saves work and keeps the two places consistent. Apple can
        also use it in featured places on the App Store and Games tabs. Its safe area is
        only 1402 pixels of 5244, so it fits a logo, a character or a short phrase.
      </p>
      <p>
        Make two files if the places need different messages. In search, people compare
        apps, and Apple says that the purpose of your app must be &ldquo;obvious at a
        glance.&rdquo; On the product page they already opened your app, so the header can
        set a mood or show new content.
      </p>

      <h2>How to Upload the Assets</h2>
      <ol>
        <li>Open App Store Connect, click <strong>Apps</strong> and select your app.</li>
        <li>Click <strong>Asset Library</strong> in the sidebar.</li>
        <li>Click the add button (<strong>+</strong>) and select <strong>Upload Creative Assets</strong>.</li>
        <li>Choose the files and click <strong>Upload</strong>.</li>
        <li>Submit the assets for review.</li>
      </ol>
      <p>
        You need the role Account Holder, Admin, App Manager or Marketing. The App Store
        Connect API can upload the files too. Asset Library shows where each approved
        asset can be used. You can also add a header or a search results asset on the
        version page. Then it goes live with that version. Before you publish, open the
        product page preview in App Store Connect to see the header, name, screenshots
        and search result together. Apple&apos;s{" "}
        <a href="https://developer.apple.com/help/app-store-connect/manage-app-information/manage-your-app-store-assets">
          asset help page
        </a>{" "}
        has all the steps.
      </p>

      <h2>Where the Assets Appear</h2>
      <table>
        <thead>
          <tr>
            <th>Place</th>
            <th>Where it is</th>
            <th>If you add nothing</th>
          </tr>
        </thead>
        <tbody>
          {PLACEMENTS.map((row) => (
            <tr key={row.placement}>
              <td>{row.placement}</td>
              <td>{row.where}</td>
              <td>{row.fallback}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        People see these assets on iOS 27 and iPadOS 27 or later. A screenshot must show
        your app in use. A creative asset does not: it can show your brand, a seasonal
        offer or new content.
      </p>

      <h2>The Detail That Affects Screenshots You Already Shipped</h2>
      <p>
        Buried in the search results section of Apple&apos;s guidance:{" "}
        <em>
          &ldquo;If you choose to not use a search result creative asset, your In-App
          Events, app previews, and screenshots will appear.&rdquo;
        </em>{" "}
        And in the screenshots section: &ldquo;Depending on orientation, up to three
        screenshots can appear in search results.&rdquo;
      </p>
      <p>
        So your screenshots are already in search results, and Apple now offers a
        separate asset for that place. If you do nothing, nothing breaks. But it does mean your first three
        screenshots are doing two jobs with different audiences: a searcher comparing
        several results at thumbnail size, and a visitor who already chose to open your
        page. Those want different compositions. A separate search results
        asset solves that.
      </p>
      <p>
        The practical read: if your first three screenshots only make sense in sequence —
        a three-panel spanning background, or a story that needs all three to land — they
        are weak in search whether or not you ever add a creative asset. That is worth
        fixing now. See{" "}
        <a href="/blog/app-store-screenshot-order">screenshot order</a> for what belongs
        first.
      </p>

      <h2>The Content Rules Are Stricter Than Most Listings</h2>
      <p>
        The most useful part of Apple&apos;s page is not about headers at
        all. It is an explicit list of what cannot appear in any asset shown on the App
        Store — screenshots included. Several of these are rules developers routinely
        break:
      </p>
      <ul>
        {CONTENT_RULES.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>
      <p>
        The pricing one catches people. A screenshot reading &ldquo;Only $2.99&rdquo; or
        &ldquo;50% off this week&rdquo; is squarely against this guidance, and so is a
        caption carrying a website URL or a &copy; symbol. The 4+ rule catches games: a
        17+ title still needs assets a child could see. Apple points at{" "}
        <a href="https://developer.apple.com/app-store/review/guidelines/#accurate-metadata">
          App Review Guideline 2.3, Accurate Metadata
        </a>{" "}
        and the Apple Advertising Policies as the enforcement backing.
      </p>
      <p>
        That backing is now explicit. The{" "}
        <a href="https://developer.apple.com/app-store/review/guidelines/#accurate-metadata">
          October 16, 2026 App Review Guidelines update
        </a>{" "}
        added guideline 2.3.14, which says creative assets must pertain to your app&rsquo;s
        content and functionality or overarching brand, follow standard metadata
        guidelines, and be appropriate for all audiences. They must not include
        inappropriate content, references to other apps with an intent to mislead,
        unverifiable product claims, or specific or discounted pricing information. It
        applies to the product page header and search results placements, so the pricing
        and claims rules above are now review criteria, not just best-practice advice.
      </p>
      <p>
        If you have a listing live right now, re-reading your screenshots against that
        list is a ten-minute job with a real chance of catching something. Our guide to{" "}
        <a href="/blog/app-store-screenshots-rejected-fix">
          why screenshots get rejected
        </a>{" "}
        covers how these come back in practice.
      </p>

      <h2>You Can Test Headers</h2>
      <p>
        Creative assets are usable on{" "}
        <a href="/blog/custom-product-pages-app-store-screenshots">
          custom product pages
        </a>
        , and Apple explicitly says product page optimization can test alternative header
        visuals. That is a more interesting experiment than most screenshot tests, because
        a header is a single image carrying a single idea — a cleaner variable than a
        five-panel screenshot set. If you already run{" "}
        <a href="/blog/ab-test-app-store-screenshots">PPO tests</a>, the header is likely
        to be the highest-signal thing you can put in one.
      </p>

      <h2>What to Do Now</h2>
      <ol>
        <li>
          Look at your first three screenshots alone. If you have no search results
          asset, they are your search result.
        </li>
        <li>
          Check your live screenshots against the content rules above: prices,
          discounts, website addresses, copyright symbols, logos of other platforms and
          Apple awards.
        </li>
        <li>
          Decide between one universal asset and two files. Start with the universal
          asset if you are not sure.
        </li>
        <li>
          Export at the sizes above, upload to Asset Library, and look at the preview
          before you submit.
        </li>
      </ol>
      <p>
        Creative assets do not replace screenshots. You still need the{" "}
        <a href="/blog/app-store-screenshot-sizes">required screenshot sizes</a>, in each
        language of your listing.
      </p>
    </BlogArticleShell>
  );
}
