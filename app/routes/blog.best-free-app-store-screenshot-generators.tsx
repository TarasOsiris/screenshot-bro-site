import type { Route } from "./+types/blog.best-free-app-store-screenshot-generators";
import { BlogArticleShell } from "~/components/BlogArticleShell";
import { FreeGeneratorTable, type FreeGenerator } from "~/components/FreeGeneratorTable";
import { buildBlogPostLinks, buildBlogPostMeta } from "~/config/blog-seo";
import { type LocaleCode } from "~/config/localization";
import { useLoaderData } from "react-router";

const SLUG = "best-free-app-store-screenshot-generators";
const CHECKED = "December 30, 2026";

const USABLE: readonly FreeGenerator[] = [
  {
    name: "AppMockUp Studio",
    href: "https://app-mockup.com/",
    account: "No",
    watermark: "Not stated",
    limit: "10 main screenshots in a project. Many ready-made templates are paid.",
    play: "Yes, phone and tablet",
    languages: "Not stated",
    source: "https://app-mockup.com/help/",
    tags: ["no-account", "play"],
  },
  {
    name: "appscreen",
    href: "https://github.com/YUZU-Hub/appscreen",
    account: "No",
    watermark: "None in the open code",
    limit: "None. Open source (MIT).",
    play: "Yes, phone, tablet and feature graphic",
    languages: "Yes. AI translation needs your own API key.",
    source: "https://github.com/YUZU-Hub/appscreen",
    tags: ["no-account", "play", "languages"],
  },
  {
    name: "Capgo generator",
    href: "https://capgo.app/tools/app-store-screenshot-generator/",
    account: "No",
    watermark: "No",
    limit: "5 screens in a set",
    play: "Yes, phone and feature graphic",
    languages: "Not stated",
    source: "https://capgo.app/tools/app-store-screenshot-generator/",
    tags: ["no-account", "no-watermark", "play"],
  },
  {
    name: "WaveSpeed AI generator",
    href: "https://wavespeed.ai/free-tools/app-store-screenshot-generator",
    account: "No",
    watermark: "No",
    limit: "10 screens in a set",
    play: "Yes, phone and tablet",
    languages: "Not stated",
    source: "https://wavespeed.ai/free-tools/app-store-screenshot-generator",
    tags: ["no-account", "no-watermark", "play"],
  },
  {
    name: "Screenshot Bro web generator",
    href: "/tools/app-store-screenshot-generator",
    own: true,
    account: "No",
    watermark: "No",
    limit: "10 screens in a set (8 for Google Play). It saves the design in a link, but not your pictures.",
    play: "Yes, phone",
    languages: "No",
    source: "/tools/app-store-screenshot-generator",
    tags: ["no-account", "no-watermark", "play", "duo"],
  },
  {
    name: "Hotpot",
    href: "https://hotpot.ai/app-store-screenshot-generator",
    account: "Not stated",
    watermark: "No",
    limit: "You edit ready-made templates. AI functions cost credits.",
    play: "Separate templates",
    languages: "Not stated",
    source: "https://hotpot.ai/app-store-screenshot-generator",
    tags: ["no-watermark", "play", "duo"],
  },
  {
    name: "Screenshot Bro app",
    href: "/",
    own: true,
    account: "No",
    watermark: "No",
    limit: "1 project, 3 rows, 5 templates in a row",
    play: "Yes, phone and tablet",
    languages: "Yes, 81 presets",
    source: "/pricing",
    tags: ["no-account", "no-watermark", "play", "languages", "duo"],
  },
  {
    name: "AppScreens Free",
    href: "https://appscreens.com/pricing",
    account: "Yes, no card",
    watermark: "Only if you use a Pro feature",
    limit: "1 project, 5 screens, essential sizes, no store upload",
    play: "Yes, phone",
    languages: "Default language only",
    source: "https://appscreens.com/pricing",
    tags: ["play"],
  },
  {
    name: "Screenshots Pro Basic",
    href: "https://screenshots.pro/pricing",
    account: "Yes",
    watermark: "Credit to the tool is required",
    limit: "Only for products that do not charge the user. No custom fonts.",
    play: "Yes",
    languages: "Paid plan",
    source: "https://screenshots.pro/license",
    tags: ["play"],
  },
  {
    name: "AppLaunchpad Free",
    href: "https://theapplaunchpad.com/pricing",
    account: "Yes",
    watermark: "Not stated",
    limit: "10 templates, 100 layouts. Pro features have “limited exports”.",
    play: "Yes",
    languages: "AI localization is in Pro",
    source: "https://theapplaunchpad.com/pricing",
    tags: ["play"],
  },
];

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
      tldr="For one set in one language, AppMockUp Studio, WaveSpeed AI, Capgo and our own web generator work in the browser with no account. For several languages, use appscreen or the free version of the Screenshot Bro app. Do not plan a release around the free plans of Previewed, Screenhance or AppLaunchFlow: their free files are too small, have a watermark, or are not available."
      ctaMessage="The free version of Screenshot Bro has one project, all device frames, 81 languages and direct store upload, with no watermark and no account."
      ctaHomeLinkLabel="the free Screenshot Bro app"
      seoLinks={[
        {
          href: "/blog/best-app-store-screenshot-tools",
          label: "Best App Store screenshot tools",
          description: "the full list, with the paid tools.",
        },
        {
          href: "/blog/screenshot-generator-vs-figma-vs-photoshop",
          label: "Generator vs Figma vs Photoshop",
          description: "when a design program is the better choice.",
        },
        {
          href: "/blog/app-store-screenshot-sizes",
          label: "App Store screenshot sizes",
          description: "the sizes to look for in the export list of a tool.",
        },
      ]}
      faqs={[
        {
          question: "Can I use screenshots from a free generator for a commercial app?",
          answer:
            "It depends on the license, not on the price. Previewed Lite gives its files under an attribution license and sells the commercial license. Screenshots Pro Basic asks for a credit in the place where you use the pictures. Hotpot says that businesses can use its templates. Read the license page of the tool before you publish.",
        },
        {
          question: "Which free generator can upload to App Store Connect?",
          answer:
            "In this list, only the free version of the Screenshot Bro app says that store upload is included. AppScreens keeps upload for its paid plans. The browser tools give you files that you upload yourself.",
        },
        {
          question: "Is Canva a free App Store screenshot generator?",
          answer:
            "We could not read the Canva pages during this check, so Canva is not in the table. If you use a general design program, set the canvas to an exact store size and export a PNG with no transparent parts.",
        },
      ]}
    >
      <p>
        “Free” has three different meanings on the pages of these tools. Some
        give you clean files at store sizes. Some give you a small plan and
        sell the rest. Some let you design for free and then ask for money at
        the download button. The table below has only the first two groups. The
        third group has its own section.
      </p>
      <p>
        <strong>Screenshot Bro is our own product.</strong> It is in the table
        two times: as a web generator and as an app. We read the public pricing,
        help and license pages of every tool on {CHECKED}. We did not make a
        full set in each tool, so this page compares what the free versions
        include, not how the results look. “Not stated” means that we did not
        find the answer on the pages of the tool.
      </p>

      <h2>Free generators that give you usable files</h2>
      <p>Select what you need. The table keeps only the tools that have it.</p>
      <FreeGeneratorTable rows={USABLE} />

      <h2>Which one to use</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Your situation</th>
            <th scope="col">Start with</th>
            <th scope="col">Why</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>First release, one language, both stores</td>
            <td>AppMockUp Studio or WaveSpeed AI</td>
            <td>Up to 10 screens and one ZIP file with all device sizes</td>
          </tr>
          <tr>
            <td>You also need a Google Play feature graphic</td>
            <td>Capgo or appscreen</td>
            <td>Both export 1024 × 500 px</td>
          </tr>
          <tr>
            <td>You want the source code, or no company behind the tool</td>
            <td>appscreen</td>
            <td>MIT license, and you can host it yourself</td>
          </tr>
          <tr>
            <td>iPhone Duo set</td>
            <td>Hotpot, or our web generator</td>
            <td>Both have the 2007 × 2853 and 1398 × 2034 px sizes</td>
          </tr>
          <tr>
            <td>Several languages with no paid plan</td>
            <td>appscreen or the Screenshot Bro app</td>
            <td>One design with a different text for each language</td>
          </tr>
          <tr>
            <td>You update the screenshots with each release</td>
            <td>Screenshot Bro app or AppScreens</td>
            <td>Your project stays, so you change one screen and export again</td>
          </tr>
          <tr>
            <td>You need only a device frame around a picture</td>
            <td>
              <a href="https://mockuphone.com/about">MockUPhone</a>
            </td>
            <td>Free and open source. It makes frames, not store layouts.</td>
          </tr>
        </tbody>
      </table>

      <h2>In the browser, with no account</h2>

      <h3>AppMockUp Studio</h3>
      <p>
        The home page says “no account required”. A project has{" "}
        <a href="https://app-mockup.com/help/articles/how-to-add-a-main-screenshot/">
          up to 10 main screenshots
        </a>
        , and the{" "}
        <a href="https://app-mockup.com/help/articles/how-to-export-instance-screenshots/">
          export
        </a>{" "}
        makes PNG, JPEG or WebP files, one at a time or in a ZIP file for all
        devices. The template store is where it earns money: on our check, 64 of
        80 templates had a price and 16 were free.
        Upload PNG or JPEG, because neither store lists WebP for screenshots.
      </p>

      <h3>appscreen</h3>
      <p>
        An open source project from YuzuHub that you can{" "}
        <a href="https://yuzu-hub.github.io/appscreen/">open in the browser</a>{" "}
        or host yourself. It has a 3D iPhone, texts in many languages and a
        folder for each language in the export. Projects stay in the storage of
        your browser, so save a copy before you clear it. One thing to know for
        Google Play: two of its tablet presets, 1200 × 1920 and 1600 × 2560 px,
        have the shape 10:16. Google asks for{" "}
        <a href="/blog/google-play-screenshot-sizes-requirements">
          16:9 or 9:16 tablet screenshots
        </a>
        .
      </p>

      <h3>Capgo and WaveSpeed AI</h3>
      <p>
        Both are free side products of companies that sell something else, and
        both state that they add no watermark and need no account. Capgo stops at five
        screens but counts the characters of your title, subtitle and keywords
        next to the design. WaveSpeed AI goes to 10 screens and also has a
        tablet size for Google Play. That size is 1600 × 2560 px, so the
        warning about 10:16 applies here too.
      </p>

      <h3>Screenshot Bro web generator (ours)</h3>
      <p>
        Our{" "}
        <a href="/tools/app-store-screenshot-generator">
          App Store screenshot generator
        </a>{" "}
        has seven layouts, one of which puts a device across two screens. It
        makes files for iPhone, iPad, iPhone Duo and Google Play phones. Its
        limits: it keeps your design in a link but not your pictures, it has no
        languages, and you cannot move elements freely. If you need those, use a different tool from this
        list.
      </p>

      <h3>Hotpot</h3>
      <p>
        You select a ready-made template and replace the picture and the words.
        Hotpot says that its templates are free to edit and download, with no
        watermark and no subscription. The iPhone page has 1320 × 2868 px and
        the two iPhone Duo sizes. Google Play templates are on a different page.
      </p>

      <h2>Free plans with a limit</h2>

      <h3>Screenshot Bro app (ours)</h3>
      <p>
        An app for Mac, iPad and iPhone. The free version has one project with
        three rows and five templates in each row. All device frames, all
        languages and the upload to App Store Connect and Google Play are
        included, and exports have no watermark. If you need a second project,
        Pro costs $2 a month, $10 a year or $30 one time on the App Store (US
        prices). It has no presets for Apple Watch, Apple TV or Apple Vision
        Pro.
      </p>

      <h3>AppScreens Free</h3>
      <p>
        One project, five screens, and the essential sizes: iPhone with the
        medium Dynamic Island display, 13-inch iPad and Google Play phones. That
        is enough for a first release in one language. Pro features appear in
        the editor, but a design that uses one gets a watermark. Pro was $99 a
        year on our check.
      </p>

      <h3>Screenshots Pro Basic</h3>
      <p>
        The plan costs $0 with no end date and has all devices and sizes. The
        cost is in the{" "}
        <a href="https://screenshots.pro/license">license</a>: you must credit
        the tool where you use the pictures, and it names the App Store and
        Google Play. The license is also only for products that do not charge the
        user. If your app has a price, or you do not want a credit in your
        listing, this plan is not for you.
      </p>

      <h3>AppLaunchpad Free</h3>
      <p>
        The pricing page lists 10 templates, 100 layouts, 70 fonts and all iOS
        and Android sizes. It also says “Pro features with limited exports” and
        gives no number. Export one screen before you spend an hour on the
        design.
      </p>

      <h2>Free to design, not free to publish</h2>
      <p>
        These tools can be a good purchase. As free generators they do not give
        you files for a store listing.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Tool</th>
            <th scope="col">What the free version gives</th>
            <th scope="col">Lowest price for clean files</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <a href="https://previewed.app/plans">Previewed Lite</a>
            </td>
            <td>Exports at 720p, which is smaller than the current iPhone sizes, with an attribution license</td>
            <td>$9.99 one time for 10 exports</td>
          </tr>
          <tr>
            <td>
              <a href="https://screenhance.com/pricing">Screenhance Free</a>
            </td>
            <td>3 exports a month, with a watermark</td>
            <td>$6 for 7 days</td>
          </tr>
          <tr>
            <td>
              <a href="https://applaunchflow.com/pricing">AppLaunchFlow Free</a>
            </td>
            <td>Design and preview of one app. Full-size downloads are not included.</td>
            <td>$9 for 7 days</td>
          </tr>
          <tr>
            <td>
              <a href="https://appscreenshotstudio.com/pricing">AppScreenshotStudio</a>
            </td>
            <td>A 14-day trial, then no free plan</td>
            <td>$4.99 a month, paid yearly</td>
          </tr>
        </tbody>
      </table>
      <p>Prices are from {CHECKED} and can change.</p>

      <h2>Test a generator in five minutes</h2>
      <ol>
        <li>Put one screenshot and one headline in the tool. Do not finish the design.</li>
        <li>Export it at the largest iPhone size, 1320 × 2868 px. If the tool asks for a card or an account at this step, you know the real price.</li>
        <li>
          Drop the file on our free{" "}
          <a href="/tools/app-store-screenshot-size-checker">size checker</a>.
          It tells you if the pixel size is correct for a store and if the file
          has an alpha channel, which Apple does not accept.
        </li>
        <li>Zoom to 100% and look for a watermark and for text that is not sharp.</li>
        <li>Close the tab and open the tool again. Now you know if your project is still there.</li>
      </ol>
    </BlogArticleShell>
  );
}
