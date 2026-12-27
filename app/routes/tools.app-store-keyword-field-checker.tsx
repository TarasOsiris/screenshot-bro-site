import { Link } from "react-router";

import type { Route } from "./+types/tools.app-store-keyword-field-checker";
import { KeywordChecker } from "~/components/tools/KeywordChecker";
import { ToolPage, toolMeta, type ToolFaq } from "~/components/tools/ToolPage";

const SLUG = "app-store-keyword-field-checker";

export const meta: Route.MetaFunction = ({ matches }) => toolMeta(matches, SLUG);

const FAQS: ToolFaq[] = [
  {
    question: "How long is the App Store keyword field?",
    answer: "The limit is 100 for each language of the listing. Apple's product page guide counts characters, and the App Store Connect help counts bytes. For English text both numbers are the same.",
  },
  {
    question: "Do I put spaces after the commas?",
    answer: "No. Apple says to separate the terms with commas and no spaces. A space is correct only between the words of one phrase.",
  },
  {
    question: "Can I use the name of a competitor?",
    answer: "No. Apple does not permit trademarks, names of celebrities and names of other apps in the keywords. An app can be rejected for this reason. This tool cannot find such names, so check them yourself.",
  },
  {
    question: "Does Google Play have a keyword field?",
    answer: "No. Google Play uses the visible text of the listing: the app name, the short description and the full description.",
  },
];

export default function KeywordCheckerPage() {
  return (
    <ToolPage
      slug={SLUG}
      title="App Store keyword field checker"
      lead="You have 100 characters. Find the ones that you waste on spaces, repeated words and words that your app name already has."
      privacy="Your keywords stay in this browser. The site does not upload or store them."
      tool={<KeywordChecker />}
      faqs={FAQS}
      sources={[
        { label: "Apple: Creating your product page", href: "https://developer.apple.com/app-store/product-page/" },
        { label: "Apple: App Store search", href: "https://developer.apple.com/app-store/search/" },
        { label: "App Store Connect help: Platform version information", href: "https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information" },
      ]}
      related={["app-store-preview", "app-store-screenshot-report", "app-store-screenshot-generator", "app-store-screenshot-gallery"]}
      cta="The keywords bring people to the page. Good screenshots make them stay. Design yours in the free app."
    >
      <h2>Apple's rules for the keyword field</h2>
      <ul>
        <li>Separate the terms with commas and use no spaces.</li>
        <li>Do not use the plural of a word that you already have in the singular.</li>
        <li>Do not use the category name or the words “app” and “game”.</li>
        <li>Do not repeat a word, and do not use filler words such as “the” and “to”.</li>
        <li>Do not use special characters such as # and @, unless they are part of your brand.</li>
      </ul>
      <h2>How to fill the free space</h2>
      <p>
        Write down how people describe the problem that your app solves. Use words that your listing does not have yet. To see which searches
        people make, read the guide to <Link to="/blog/app-store-keyword-research">App Store keyword research</Link>.
      </p>
      <p>
        The word checks on this page are for English. The counters work for all languages. The tool does not know how many people search for a word.
      </p>
    </ToolPage>
  );
}
