import { Link } from "react-router";

import type { Route } from "./+types/tools.app-store-header-maker";
import { BannerMaker } from "~/components/tools/BannerMaker";
import { ToolPage, toolMeta, type ToolFaq } from "~/components/tools/ToolPage";
import { APPLE_ASSETS_URL } from "~/config/store-sizes";
import { APPLE_FORMATS } from "~/lib/tools/banner";

const SLUG = "app-store-header-maker";

export const meta: Route.MetaFunction = ({ matches }) => toolMeta(matches, SLUG);

const FAQS: ToolFaq[] = [
  {
    question: "What size is the App Store product page header?",
    answer: "3840 × 1646 px as a PNG file. You can also use one universal asset of 5244 × 2950 px for the header and the search results. The pictures cannot have an alpha channel.",
  },
  {
    question: "What size is the search results asset?",
    answer: "From 1920 × 1280 to 3840 × 2560 px, in the shape 3:2, as a JPEG or PNG file. This page makes the maximum size.",
  },
  {
    question: "What is the art safe area?",
    answer: "It is the central part that Apple keeps visible on all screen sizes. For the header it is 1646 × 661 px, for the search results 2168 × 1030 px, and for the universal asset 1402 × 962 px. The text on this page stays in this area. The lower part of a device can go past it.",
  },
  {
    question: "Who sees these pictures?",
    answer: "People with iOS 27 or iPadOS 27 and later. On older versions the product page starts with your screenshots.",
  },
];

export default function HeaderMakerPage() {
  return (
    <ToolPage
      slug={SLUG}
      title="App Store header maker"
      lead="Make the iOS 27 product page header and the search results asset. The text stays in Apple's safe area, and each file has the exact size."
      tool={<BannerMaker store="apple" />}
      faqs={FAQS}
      sources={[
        { label: "Apple: Creative assets specifications", href: APPLE_ASSETS_URL },
        { label: "Apple: App Store asset best practices", href: "https://developer.apple.com/app-store/asset-best-practices/" },
      ]}
      related={["app-store-screenshot-generator", "app-store-preview", "app-store-screenshot-size-checker", "app-store-screenshot-gallery"]}
      cta="The header is the first picture. Design the screenshots below it in the free app."
    >
      <h2>Safe areas and sizes</h2>
      <div className="soft-panel my-6 overflow-x-auto rounded-2xl">
        <table className="tool-table">
          <thead>
            <tr><th scope="col">Asset</th><th scope="col">Size</th><th scope="col">Art safe area</th><th scope="col">File</th></tr>
          </thead>
          <tbody>
            {APPLE_FORMATS.map(({ id, label, width, height, safe: [x, y, w, h] }) => (
              <tr key={id}>
                <th scope="row">{label}</th>
                <td>{width} × {height}</td>
                <td>{w} × {h} at x {x}, y {y}</td>
                <td>{id === "search" ? "JPEG or PNG" : "PNG"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>What Apple recommends</h2>
      <ul>
        <li>Show one clear idea. A picture with too many parts has less effect.</li>
        <li>Use a short phrase, or no text. Translate it for each language of your app.</li>
        <li>Put the main subject in the center and let the background fill the rest.</li>
        <li>Do not include prices, discounts, website addresses, copyright symbols or claims that nobody can verify.</li>
        <li>Do not include logos of other platforms or an Apple recognition such as Editor's Choice.</li>
      </ul>
      <p>
        For the upload steps and the rules for video, read the{" "}
        <Link to="/blog/app-store-creative-assets">guide to App Store creative assets</Link>.
      </p>
    </ToolPage>
  );
}
