import { Link } from "react-router";

import type { Route } from "./+types/tools.app-store-screenshot-report";
import { ScreenshotReport } from "~/components/tools/ScreenshotReport";
import { ToolPage, toolMeta, type ToolFaq } from "~/components/tools/ToolPage";
import { APPLE_SIZES_URL } from "~/config/store-sizes";

const SLUG = "app-store-screenshot-report";

export const meta: Route.MetaFunction = ({ matches }) => toolMeta(matches, SLUG);

const FAQS: ToolFaq[] = [
  {
    question: "Can I check an app that is not mine?",
    answer: "Yes. The report uses only the public data of the App Store, so you can check a competitor or any other app.",
  },
  {
    question: "What does the result mean?",
    answer:
      "It is the number of checks that the listing passed. It is not a quality score, and it does not predict downloads. Each check shows what was measured.",
  },
  {
    question: "Why does the report show older screenshots than my listing?",
    answer:
      "Apple's public data needs some time to update after a release. It also gives only one iPhone set for each app. If your app has different sets for different iPhone sizes, you can see one of the smaller sizes here.",
  },
  {
    question: "Does the report work for Google Play?",
    answer: "No. Google has no public data service for app listings. You can use the listing preview to see your app in a Google Play layout.",
  },
];

export default function ScreenshotReportPage() {
  return (
    <ToolPage
      slug={SLUG}
      title="App Store screenshot report"
      lead="Enter an app and see how its screenshots compare with the top 100 apps in the same category."
      privacy="Your browser gets the listing directly from Apple. This site does not get the name of the app."
      tool={<ScreenshotReport />}
      faqs={FAQS}
      sources={[
        { label: "Apple: iTunes Search API", href: "https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/index.html" },
        { label: "Apple: Screenshot specifications", href: APPLE_SIZES_URL },
      ]}
      related={["app-store-screenshot-gallery", "app-store-screenshot-generator", "app-store-preview", "app-store-screenshot-statistics"]}
      cta="Is it time for new screenshots? Make them in the free app."
    >
      <h2>What the report checks</h2>
      <p>The report has six checks that a computer can measure. It does not judge if a design is beautiful.</p>
      <ul>
        <li><strong>Three or more screenshots.</strong> The App Store search results can show the first three portrait screenshots.</li>
        <li><strong>The number for the category.</strong> The comparison is with the median of the top free chart, from our <Link to="/app-store-screenshot-statistics">screenshot statistics</Link>.</li>
        <li><strong>No repeated pictures.</strong> Two pictures that are almost the same use two places for one idea.</li>
        <li><strong>One orientation.</strong> A set with portrait and landscape pictures is not aligned on the product page.</li>
        <li><strong>iPad screenshots.</strong> Apple requires a 13-inch iPad set if the app runs on iPad.</li>
        <li><strong>App languages.</strong> The number of languages in the public data of the app.</li>
      </ul>
      <h2>What to do after the report</h2>
      <p>
        Look at the part “Next to the other apps” first. People see your screenshots in a list, not alone. If the first picture has the
        same color and the same type of headline as the others, make a variant that is different and{" "}
        <Link to="/blog/ab-test-app-store-screenshots">test it</Link>. Then read the{" "}
        <Link to="/blog/app-store-screenshot-mistakes">common screenshot mistakes</Link>.
      </p>
    </ToolPage>
  );
}
