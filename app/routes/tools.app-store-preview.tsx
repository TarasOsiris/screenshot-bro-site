import { Link } from "react-router";

import type { Route } from "./+types/tools.app-store-preview";
import { ListingPreview } from "~/components/tools/ListingPreview";
import { ToolPage, toolMeta, type ToolFaq } from "~/components/tools/ToolPage";

const SLUG = "app-store-preview";

export const meta: Route.MetaFunction = ({ matches }) => toolMeta(matches, SLUG);

const FAQS: ToolFaq[] = [
  {
    question: "How long can an app name be?",
    answer: "On the App Store, the name and the subtitle can each have up to 30 characters. On Google Play, the app name can have up to 30 characters and the short description up to 80.",
  },
  {
    question: "Can I preview an app that is not released?",
    answer: "Yes. Type the text and add your icon and screenshots from this computer. The files stay in your browser.",
  },
  {
    question: "Is this the same as an app preview video?",
    answer: "No. This page shows how the listing looks. An app preview is a video of up to 30 seconds on the App Store product page.",
  },
  {
    question: "Can I send the preview to a client?",
    answer: "Yes. The link holds all the text of the preview. If you loaded a live app, the link also shows its icon and screenshots. For pictures from your own computer, save the search result as a picture and send that file.",
  },
];

export default function ListingPreviewPage() {
  return (
    <ToolPage
      slug={SLUG}
      title="App Store and Google Play preview"
      lead="See your icon, name, subtitle and screenshots as people see them in the search results and on the product page."
      privacy="Your text and files stay in this browser. If you load a live app, your browser gets the data directly from Apple."
      tool={<ListingPreview />}
      faqs={FAQS}
      sources={[
        { label: "Apple: Creating your product page", href: "https://developer.apple.com/app-store/product-page/" },
        { label: "Google: Create and set up your app", href: "https://support.google.com/googleplay/android-developer/answer/9859152" },
      ]}
      related={["app-store-screenshot-generator", "app-store-screenshot-report", "app-store-keyword-field-checker", "app-icon-generator"]}
      cta="Does the first screenshot need work? Make a new set in the free app."
    >
      <h2>What to look for in the search results</h2>
      <ul>
        <li><strong>The first three screenshots.</strong> They are small. If you cannot read the headline here, a person in the store cannot read it either.</li>
        <li><strong>The end of the name.</strong> A long name can be cut in the search results. Put the important word at the start.</li>
        <li><strong>The icon in dark mode.</strong> An icon with a black background can disappear on a black page.</li>
        <li><strong>The subtitle.</strong> It must add something new. Do not repeat the words of the name.</li>
      </ul>
      <h2>How to use the space</h2>
      <p>
        Apple indexes the name, the subtitle and the keyword field for search, so use each word one time only. The{" "}
        <Link to="/tools/app-store-keyword-field-checker">keyword field checker</Link> finds the repeated words. For the text on the
        pictures, read the <Link to="/blog/app-store-screenshot-copywriting-examples">screenshot headline examples</Link>.
      </p>
    </ToolPage>
  );
}
