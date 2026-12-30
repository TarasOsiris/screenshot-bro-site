import { Link } from "react-router";

import type { Route } from "./+types/tools.app-store-screenshot-size-checker";
import { EmbedCode } from "~/components/tools/EmbedCode";
import { SizeChecker } from "~/components/tools/SizeChecker";
import { AppleSizeTable, GoogleSizeTable } from "~/components/tools/SizeTable";
import { ToolPage, toolMeta, type ToolFaq } from "~/components/tools/ToolPage";
import { SITE_NAME, SITE_URL } from "~/config/site";
import { APPLE_SIZES_URL, GOOGLE_ASSETS_URL, LISTING_ASSETS, SIZES_VERIFIED, formatSize } from "~/config/store-sizes";
import { longDate } from "~/lib/store-gallery";

const SLUG = "app-store-screenshot-size-checker";

export const meta: Route.MetaFunction = ({ matches }) => toolMeta(matches, SLUG);

const FAQS: ToolFaq[] = [
  {
    question: "What size are App Store screenshots in 2026?",
    answer:
      "For iPhone, make a 6.9-inch set at 1320 × 2868, 1290 × 2796 or 1260 × 2736 px. If the app runs on iPad, also make a 13-inch set at 2064 × 2752 or 2048 × 2732 px. Apple scales these sets for smaller displays. Landscape files with the same numbers in the other order are also accepted.",
  },
  {
    question: "Why does App Store Connect say that my screenshot dimensions are wrong?",
    answer:
      "App Store Connect accepts only the exact pixel sizes of the display that you upload to. A difference of one pixel is too much. Drop the file on this page to see which display it matches, or change it to the nearest accepted size.",
  },
  {
    question: "Why does Apple refuse a PNG file with the correct size?",
    answer:
      "The file possibly has an alpha channel. Apple's specification says that images cannot include alpha channels or transparencies. Some editors add the channel even if no part of the picture is transparent. The files from this page have no alpha channel.",
  },
  {
    question: "What size are Google Play screenshots?",
    answer:
      "Google Play has a range. Each side of a phone screenshot must be from 320 to 3,840 px, and the long side can be a maximum of 2.3 times the short side. For recommendations in the store, Google asks for four or more screenshots (three for games) of at least 1080 px, in the shape 9:16 or 16:9.",
  },
  {
    question: "How many screenshots can I upload?",
    answer: "On the App Store, from 1 to 10 for each display size. On Google Play, up to 8 for each device type, with a minimum of 2 for the listing.",
  },
];

const EMBED = `<iframe src="${SITE_URL}/embed/app-store-screenshot-sizes" title="App Store screenshot sizes" width="100%" height="640" style="border:0" loading="lazy"></iframe>\n<p><a href="${SITE_URL}/tools/${SLUG}">App Store screenshot sizes</a> by ${SITE_NAME}</p>`;

export default function SizeCheckerPage() {
  return (
    <ToolPage
      slug={SLUG}
      title="App Store screenshot size checker"
      lead="Drop your files to see which App Store and Google Play sizes they match. If a size is wrong, change it here and download the correct file."
      tool={<SizeChecker />}
      faqs={FAQS}
      sources={[
        { label: "Apple: Screenshot specifications", href: APPLE_SIZES_URL },
        { label: "Google: Add preview assets to showcase your app", href: GOOGLE_ASSETS_URL },
      ]}
      related={["app-store-screenshot-generator", "app-store-screenshot-report", "google-play-feature-graphic-maker", "app-icon-generator"]}
      cta="Make one design and export it at all the store sizes in the free app."
    >
      <h2 id="app-store-sizes">All App Store screenshot sizes</h2>
      <p>
        These are the sizes that Apple lists, checked on {longDate(SIZES_VERIFIED)}. For the newer iPhone and iPad displays, each size also works in landscape. You can
        upload 1 to 10 screenshots for each display. To see which sizes you need and which ones Apple makes for you, read{" "}
        <Link to="/blog/app-store-screenshot-sizes">App Store screenshot sizes</Link>.
      </p>
      <div className="soft-panel my-6 overflow-x-auto rounded-2xl"><AppleSizeTable /></div>
      <h2 id="google-play-sizes">Google Play screenshot sizes</h2>
      <p>Google Play does not use fixed sizes. A screenshot must be a JPEG or a 24-bit PNG file with no alpha channel, and stay in these limits. The guide to{" "}
        <Link to="/blog/google-play-screenshot-sizes-requirements">Google Play Store screenshot sizes</Link> explains each device.
      </p>
      <div className="soft-panel my-6 overflow-x-auto rounded-2xl"><GoogleSizeTable /></div>
      <h2 id="other-sizes">Sizes of the other store pictures</h2>
      <div className="soft-panel my-6 overflow-x-auto rounded-2xl">
        <table className="tool-table">
          <thead><tr><th scope="col">Picture</th><th scope="col">Pixels</th><th scope="col">File</th></tr></thead>
          <tbody>
            {LISTING_ASSETS.map((asset) => (
              <tr key={asset.id}>
                <th scope="row" className="text-[0.9375rem]! text-ink!">{asset.name}</th>
                <td className="whitespace-nowrap tabular-nums">{formatSize(asset.size)}</td>
                <td>{asset.format}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        You can make these pictures here: the <Link to="/tools/google-play-feature-graphic-maker">feature graphic</Link>, the{" "}
        <Link to="/tools/app-store-header-maker">product page header</Link> and the <Link to="/tools/app-icon-generator">app icons</Link>.
      </p>
      <h2 id="use-the-table">Use this table on your site or in a script</h2>
      <p>
        Put the size table on your own page with this code. For scripts, the same data is available as{" "}
        <a href="/data/store-screenshot-sizes.json">JSON</a>.
      </p>
      <EmbedCode code={EMBED} />
    </ToolPage>
  );
}
