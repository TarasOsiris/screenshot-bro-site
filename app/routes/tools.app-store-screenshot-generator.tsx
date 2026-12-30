import { Link } from "react-router";

import type { Route } from "./+types/tools.app-store-screenshot-generator";
import { ScreenshotGenerator } from "~/components/tools/ScreenshotGenerator";
import { ToolPage, toolMeta, type ToolFaq } from "~/components/tools/ToolPage";
import { APPLE_SIZES_URL, GOOGLE_ASSETS_URL } from "~/config/store-sizes";

const SLUG = "app-store-screenshot-generator";

export const meta: Route.MetaFunction = ({ matches }) => toolMeta(matches, SLUG);

const SIZE_USE = [
  { device: "iPhone", sizes: ["1320 × 2868", "1284 × 2778", "1206 × 2622"], use: "Every iPhone app. The 1206 × 2622 set is for the 6.3-inch display that Apple lists as required." },
  { device: "iPad", sizes: ["2064 × 2752", "1668 × 2420"], use: "Every app that runs on iPad. The 13-inch set (2064 × 2752) is required." },
  { device: "iPhone Duo", sizes: ["2007 × 2853", "1398 × 2034"], use: "From April 2027, apps that use the iOS 27.1 SDK or later." },
  { device: "Google Play phone", sizes: ["1080 × 1920", "1440 × 2560"], use: "Every Android app. Both are 9:16, the shape that Google asks for in its recommendations." },
];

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
      lead="Make a full set of App Store and Google Play screenshots in your browser. Add your screens, write the headlines and download each file at the exact store size. Free, with no account and no watermark."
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
      <h2>Sizes that the generator makes</h2>
      <div className="soft-panel my-6 overflow-x-auto rounded-2xl">
      <table className="tool-table">
        <thead>
          <tr>
            <th scope="col">Device</th>
            <th scope="col">Files in the ZIP</th>
            <th scope="col">When you need it</th>
          </tr>
        </thead>
        <tbody>
          {SIZE_USE.map((row) => (
            <tr key={row.device}>
              <th scope="row" className="text-[0.9375rem]! text-ink!">{row.device}</th>
              <td className="tabular-nums">
                {row.sizes.map((size) => <span key={size} className="block whitespace-nowrap">{size}</span>)}
              </td>
              <td>{row.use}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      <p>
        Each size has its own folder in the ZIP file, and the files have numbers in the order of your set. If you do not have a set for a
        display, Apple scales a different one of your sets. The guide to <Link to="/blog/app-store-screenshot-sizes">App Store screenshot
        sizes</Link> shows which one. If you already have pictures with a wrong size, use
        the <Link to="/tools/app-store-screenshot-size-checker">size checker</Link>.
      </p>
      <h2>Seven layouts and when to use them</h2>
      <ul>
        <li><strong>Text on top:</strong> the safe choice for the first screen. The headline stays easy to read in search results.</li>
        <li><strong>Whole device:</strong> shows the full screen, so people can see the tab bar and the buttons.</li>
        <li><strong>Text at the bottom:</strong> use it when the important part of your app is at the top of the screen.</li>
        <li><strong>Tilted:</strong> breaks the rhythm of a set in which each picture has the same shape. One time in a set is enough.</li>
        <li><strong>Across two screens:</strong> one device over the edge of two pictures. It uses two places in your set.</li>
        <li><strong>No frame:</strong> your screen with round corners. This is a good choice for games and for wide pictures.</li>
        <li>
          <strong>Only text:</strong> use it for one short statement. App Review wants most of the screenshots to show the app in use. Read
          the <Link to="/blog/app-store-screenshot-majority-rule">majority rule</Link> before you use this layout more than one time.
        </li>
      </ul>
      <h2>Make a second language or a second app</h2>
      <p>
        “Copy link to this design” puts the colors, the font, the layouts and the words in a link. Your pictures are not in the link. Open it
        later, change the headlines and add the screens of the other language. This is quick for two or three languages. For more, a program
        that keeps all languages in one project saves time. The list of the <Link to="/blog/best-free-app-store-screenshot-generators">best
        free App Store screenshot generators</Link> shows which ones can do that, and what each free version leaves out.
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
