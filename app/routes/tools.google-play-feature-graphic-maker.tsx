import { Link } from "react-router";

import type { Route } from "./+types/tools.google-play-feature-graphic-maker";
import { BannerMaker } from "~/components/tools/BannerMaker";
import { ToolPage, toolMeta, type ToolFaq } from "~/components/tools/ToolPage";
import { GOOGLE_ASSETS_URL } from "~/config/store-sizes";

const SLUG = "google-play-feature-graphic-maker";

export const meta: Route.MetaFunction = ({ matches }) => toolMeta(matches, SLUG);

const FAQS: ToolFaq[] = [
  {
    question: "What size is the Google Play feature graphic?",
    answer: "1024 × 500 px, as a JPEG or a 24-bit PNG file with no alpha channel. You need one to publish a store listing.",
  },
  {
    question: "Where does the feature graphic appear?",
    answer: "It is the cover of your promo video on the store listing, with a play button on top. Google Play can also use it in other places in the store, for example for recommendations.",
  },
  {
    question: "Which words can I not use?",
    answer: "Google asks you not to use content about ranking, prices or promotions. Its examples include “Best”, “#1”, “Top”, “New”, “Free”, “Discount”, “Sale” and “Million Downloads”. This tool shows a message if your text has one of them.",
  },
  {
    question: "Can I put my app icon in the graphic?",
    answer: "Google recommends that you do not repeat the app icon, because the store often shows both together. Use the colors of the icon and a different picture.",
  },
];

export default function FeatureGraphicPage() {
  return (
    <ToolPage
      slug={SLUG}
      title="Google Play feature graphic maker"
      lead="Make a 1024 × 500 px feature graphic in your browser. Check it with the play button, and download a file that the Play Console accepts."
      tool={<BannerMaker store="google" />}
      faqs={FAQS}
      sources={[{ label: "Google: Add preview assets to showcase your app", href: GOOGLE_ASSETS_URL }]}
      related={["app-store-screenshot-generator", "app-store-preview", "app-icon-generator", "app-store-screenshot-size-checker"]}
      cta="The feature graphic needs screenshots that fit. Design the full set in the free app."
    >
      <h2>Google's advice for the feature graphic</h2>
      <ul>
        <li>Keep the important parts near the center. The store can cut the edges or put other elements over them.</li>
        <li>Do not use pure white, black or dark gray. These colors disappear in the background of the store.</li>
        <li>Do not add small details. People see the graphic on a phone.</li>
        <li>Do not use pictures of devices, because they become old quickly. For this reason the frame is off when you start.</li>
        <li>Translate the text for each language of the listing.</li>
      </ul>
      <p>
        The dashed line in the preview is our recommendation for the margins. Google does not give exact numbers for them.
      </p>
      <h2>Examples</h2>
      <p>
        For examples and more rules, read <Link to="/blog/google-play-feature-graphic-size-template-examples">feature graphic size, template and examples</Link>.
        For the other pictures of the listing, use the{" "}
        <Link to="/blog/google-play-store-listing-graphics-checklist">checklist of all Google Play graphics</Link>.
      </p>
    </ToolPage>
  );
}
