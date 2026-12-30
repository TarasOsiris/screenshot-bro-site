import type { Route } from "./+types/blog.app-store-screenshots-not-showing";
import { BlogArticleShell } from "~/components/BlogArticleShell";
import { buildBlogPostLinks, buildBlogPostMeta } from "~/config/blog-seo";
import { type LocaleCode } from "~/config/localization";
import { useLoaderData } from "react-router";

const SLUG = "app-store-screenshots-not-showing";

const HELP = "https://developer.apple.com/help/app-store-connect";
const STATUSES = `${HELP}/reference/app-information/app-and-submission-statuses`;
const ASSETS = `${HELP}/manage-app-information/manage-your-app-store-assets`;
const thread = (id: number) => `https://developer.apple.com/forums/thread/${id}`;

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
      tldr="If the screenshots are missing only in search results, the app is probably installed on that iPhone: the App Store hides the pictures of apps that you already have. If the product page shows old screenshots, the new version is usually not released yet, or it was released less than 24 hours ago. Screenshots go live with a version, not when you save them."
      ctaMessage="Make a new set, keep the old one in the project, and upload the right pictures to each language from Screenshot Bro."
      seoLinks={[
        {
          href: "/blog/change-app-store-screenshots-without-updating-app",
          label: "Change screenshots without an app update",
          description: "what you can edit on a live app, and what needs a version.",
        },
        {
          href: "/blog/app-store-screenshots-rejected-fix",
          label: "App Store screenshots rejected",
          description: "for screenshots that App Review does not accept.",
        },
        {
          href: "/blog/upload-screenshots-to-app-store-connect",
          label: "Upload screenshots to App Store Connect",
          description: "the full upload, one display and language at a time.",
        },
      ]}
      faqs={[
        {
          question: "How long do new App Store screenshots take to appear?",
          answer:
            "Up to 24 hours after the version is released, says Apple. If you selected manual release, that time starts when you select the release button, not when App Review approves the version.",
        },
        {
          question: "Can I turn screenshots on for apps that I have installed?",
          answer:
            "We found no setting for it. Tap the app in the search results to open its product page. All screenshots are there.",
        },
        {
          question: "Do I lose my screenshots when I make a new version?",
          answer:
            "No. App Store Connect copies the metadata of the last version to the new one. You then replace only the pictures that you want to change.",
        },
      ]}
    >
      <h2>Find your case</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">What you see</th>
            <th scope="col">Probable cause</th>
            <th scope="col">Quick check</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>No screenshots in search, but they are on the product page</td>
            <td>The app is installed on this device</td>
            <td>Search on a device that never had the app</td>
          </tr>
          <tr>
            <td>One wide picture in search, no screenshots</td>
            <td>A search results asset, or an event</td>
            <td>Look for creative assets and In-App Events in App Store Connect</td>
          </tr>
          <tr>
            <td>Old screenshots on the product page</td>
            <td>The version is not released, or it is less than 24 hours old</td>
            <td>Look at the status of the version</td>
          </tr>
          <tr>
            <td>Other people see different screenshots</td>
            <td>A test, a custom product page or a different language</td>
            <td>Compare the public list of screenshots (see below)</td>
          </tr>
          <tr>
            <td>You cannot edit or add pictures in App Store Connect</td>
            <td>The version is in review or already live</td>
            <td>Look at the status of the version</td>
          </tr>
          <tr>
            <td>The upload ends, but the picture is not there</td>
            <td>A wrong file, the Asset Library, or a fault at Apple</td>
            <td>Check the file size, then the place of the upload</td>
          </tr>
        </tbody>
      </table>

      <h2>No screenshots in search results</h2>
      <p>
        <strong>The app is installed.</strong> Since iOS 15, the App Store shows
        only the icon and the name of an app that you already have. Other apps
        keep their screenshots.{" "}
        <a href="https://www.macrumors.com/2021/06/09/ios-15-app-store-search-results/">
          MacRumors
        </a>{" "}
        reported the change in June 2021, and{" "}
        <a href="https://appfigures.com/resources/guides/ios15-aso-updates">
          Appfigures
        </a>{" "}
        noted that Apple did not announce it. We also found no Apple page about
        it, so it can change. It is the usual reason why developers do not see
        the screenshots of their own app in search. To check, use a device and an Apple
        Account that never had the app.
      </p>
      <p>
        <strong>A different picture has the place.</strong> On iOS 27 and later,
        a search results asset replaces the screenshots in search. If you do not
        use one, Apple shows your{" "}
        <a href="https://developer.apple.com/app-store/asset-best-practices/">
          events, previews and screenshots
        </a>
        . An{" "}
        <a href="https://developer.apple.com/app-store/search/">
          In-App Event
        </a>{" "}
        also takes the place of the screenshots, but only for people who
        downloaded the app before. Our guide to the{" "}
        <a href="/blog/app-store-creative-assets">
          header and search results assets
        </a>{" "}
        shows where to find them.
      </p>
      <p>
        <strong>The first picture is a video or is wide.</strong> Apple shows up to
        three pictures in search. An app preview comes first, and one landscape
        picture can fill the row, so the rest is only on the product page.
      </p>

      <h2>Old screenshots on the product page</h2>
      <p>
        Open App Store Connect and read the{" "}
        <a href={STATUSES}>status</a> of the version that has the new pictures:
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Status</th>
            <th scope="col">Are the new screenshots live?</th>
            <th scope="col">What to do</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Prepare for Submission</td>
            <td>No</td>
            <td>Submit the version for review</td>
          </tr>
          <tr>
            <td>Waiting for Review, In Review</td>
            <td>No</td>
            <td>Wait. You cannot edit the pictures now.</td>
          </tr>
          <tr>
            <td>Pending Developer Release</td>
            <td>No. This is approved, but not live.</td>
            <td>Release the version yourself</td>
          </tr>
          <tr>
            <td>Processing for Distribution</td>
            <td>Not yet</td>
            <td>Wait up to 24 hours. After that, contact Apple.</td>
          </tr>
          <tr>
            <td>Ready for Distribution</td>
            <td>Yes, after up to 24 hours</td>
            <td>Do the check in the next section</td>
          </tr>
        </tbody>
      </table>
      <p>
        If you made the new pictures but the only version is the live one, there
        is nothing to release. You must{" "}
        <a href="/blog/change-app-store-screenshots-without-updating-app">
          create a new version
        </a>{" "}
        first.
      </p>

      <h2>See which screenshots are live</h2>
      <p>
        Your phone is not a good witness. It can keep an old page, and it can be
        part of a test. Apple has a{" "}
        <a href="https://performance-partners.apple.com/search-api">
          public lookup address
        </a>{" "}
        that shows the current list for a country. Put in the number from your
        App Store link and the country:
      </p>
      <pre>
        <code>{`https://itunes.apple.com/lookup?id=YOUR_APP_ID&country=us`}</code>
      </pre>
      <ol>
        <li>Open the address in a browser. It gives a text file.</li>
        <li>
          Find <code>screenshotUrls</code> for iPhone and{" "}
          <code>ipadScreenshotUrls</code> for iPad. An empty list means that the
          store has no pictures for that device.
        </li>
        <li>
          Read the file names in the links. On December 30, 2026, the links of
          the three large apps that we looked at still had the names of the
          uploaded files. If you see the name of your new file, the change is
          live.
        </li>
        <li>
          Compare <code>version</code> and <code>currentVersionReleaseDate</code>{" "}
          with App Store Connect.
        </li>
        <li>
          Change <code>us</code> to a different country, for example{" "}
          <code>de</code>, and do it again.
        </li>
      </ol>
      <p>
        If the list has your new files and the phone does not, wait or look on a
        different device. If the list has the old files more than 24 hours after
        the release, contact Apple. A developer described this in{" "}
        <a href={thread(805842)}>a forum thread from November 2025</a>: two new
        builds, several days, and still the old pictures. The thread has no
        answer, so support is the better way.
      </p>

      <h2>Different people see different screenshots</h2>
      <ul>
        <li>
          <strong>Product page test:</strong> Apple shows up to three versions to
          random groups of people for up to 90 days. One person always sees the
          same version. Stop the test if you want one set for all.
        </li>
        <li>
          <strong>Custom product page:</strong> it has its own screenshots, and it
          can appear in search for its keywords. New pictures in the main version
          do not change it.
        </li>
        <li>
          <strong>Language:</strong> a language with no pictures of its own takes
          the ones from your primary language. A language that has old pictures
          keeps them. Replace them in each language.
        </li>
        <li>
          <strong>Device:</strong> a small iPhone shows its own set if you made one
          years ago. Look for old sets in Media Manager. If you delete a set, Apple{" "}
          <a href="/blog/app-store-screenshot-sizes">scales a larger one</a>.
        </li>
      </ul>

      <h2>Screenshots do not show in App Store Connect</h2>
      <ol>
        <li>
          <strong>Check the status.</strong> You can{" "}
          <a href={ASSETS}>add or delete screenshots</a> only in Prepare for
          Submission, Invalid Binary, Rejected, Metadata Rejected and Developer
          Rejected.
        </li>
        <li>
          <strong>Check where you put the file.</strong> An upload to the Asset
          Library is only in the library. You must also put the picture on the
          version page.
        </li>
        <li>
          <strong>Check the display and the language.</strong> The page shows one
          of each at a time. The picture can be in a different tab.
        </li>
        <li>
          <strong>Check the file.</strong> The free{" "}
          <a href="/tools/app-store-screenshot-size-checker">size checker</a>{" "}
          finds a wrong pixel size and an alpha channel.
        </li>
        <li>
          <strong>Delete the picture and upload it one time more,</strong> as a
          JPEG with a short file name. Do one file first, not ten.
        </li>
        <li>
          <strong>Ask Apple.</strong> Sometimes the fault is not in your files.
        </li>
      </ol>
      <p>
        These reports show what a fault at Apple looks like. In{" "}
        <a href={thread(850445)}>October 2026</a>, the preview in App Store
        Connect showed no screenshots, but the API said that they were there. The
        developer later wrote that the problem was fixed. In <a href={thread(841126)}>August 2026</a>, a picture of 1242 ×
        2688 px disappeared after the upload in two browsers and on more than one
        Mac. In <a href={thread(820587)}>March 2026</a>, “still uploading” stopped
        a submission. The last two threads have no solution from Apple.
      </p>
      <p>
        When you <a href="https://developer.apple.com/contact/">contact Apple</a>, send the app ID, the version, the language, the
        display, the time of the upload and one of the files. This saves the first
        exchange of messages.
      </p>
    </BlogArticleShell>
  );
}
