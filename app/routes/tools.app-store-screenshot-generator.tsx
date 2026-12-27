import { Link } from "react-router";

import type { Route } from "./+types/tools.app-store-screenshot-generator";
import { ScreenshotGenerator } from "~/components/tools/ScreenshotGenerator";
import { ToolPage, toolMeta, type ToolFaq } from "~/components/tools/ToolPage";
import { APPLE_SIZES_URL, GOOGLE_ASSETS_URL } from "~/config/store-sizes";

const SLUG = "app-store-screenshot-generator";

export const meta: Route.MetaFunction = ({ matches }) => toolMeta(matches, SLUG);

const FAQS: ToolFaq[] = [
  {
    question: "Is this App Store screenshot generator free?",
    answer: "Yes. There is no account, no watermark and no limit on the number of downloads.",
  },
  {
    question: "Which sizes can I download?",
    answer:
      "For iPhone: 1320 × 2868, 1284 × 2778 and 1206 × 2622 px. For iPad: 2064 × 2752 and 1668 × 2420 px. For iPhone Duo: 2007 × 2853 px for the inner display and 1398 × 2034 px for the outer display. For Google Play phones: 1080 × 1920 and 1440 × 2560 px.",
  },
  {
    question: "Does App Store Connect accept the PNG files?",
    answer:
      "The PNG files have 24-bit color and no alpha channel, and each file has the exact size of a display slot. Apple does not accept screenshots with an alpha channel or transparent parts.",
  },
  {
    question: "Where do my screenshots go?",
    answer: "They stay in your browser. The page draws the pictures on your computer and does not upload your files.",
  },
  {
    question: "What is the difference between this page and the Screenshot Bro app?",
    answer:
      "This page makes one set with a fixed group of layouts. The app has free placement of each element, more templates and device frames, translations into 81 languages, saved projects and direct upload to App Store Connect and Google Play.",
  },
];

export default function ScreenshotGeneratorPage() {
  return (
    <ToolPage
      slug={SLUG}
      title="App Store screenshot generator"
      lead="Add your screens, write the headlines and download a full set at the exact App Store and Google Play sizes. Free, with no account and no watermark."
      tool={<ScreenshotGenerator />}
      faqs={FAQS}
      sources={[
        { label: "Apple: Screenshot specifications", href: APPLE_SIZES_URL },
        { label: "Google: Add preview assets to showcase your app", href: GOOGLE_ASSETS_URL },
      ]}
      related={["app-store-screenshot-report", "app-store-preview", "app-store-screenshot-gallery", "app-icon-generator"]}
      cta="Do you need more control? Design, translate and upload your screenshots in the free app."
    >
      <h2>How to make a set</h2>
      <ol>
        <li>Take a screenshot of each screen that you want to show. On an iPhone, push the side button and the volume up button at the same time.</li>
        <li>Drop all the files on “Add all your screenshots”. They fill the screens in order.</li>
        <li>Select a screen and write its headline. Use a few words that a person can read on a small picture.</li>
        <li>Select a style. The colors, the font and the shapes change on all screens at the same time.</li>
        <li>Download the ZIP file and upload the pictures to App Store Connect or the Play Console.</li>
      </ol>
      <h2>Which size to upload</h2>
      <p>
        If your iPhone app has a 6.9-inch set, Apple scales it down for smaller iPhones that have no set of their own. If the app
        runs on iPad, a 13-inch iPad set is also required. The <Link to="/tools/app-store-screenshot-size-checker">size checker</Link> has
        the full list for each display.
      </p>
      <h2>Two screens, one picture</h2>
      <p>
        The layout “Across two screens” puts one device over the edge between two screenshots. People see the edge of the second
        picture and swipe. The background gradient and the shapes also continue from one screen to the next. To see how
        well-known apps do this, open the <Link to="/app-store-screenshot-gallery">screenshot gallery</Link> and select “Connected”.
      </p>
    </ToolPage>
  );
}
