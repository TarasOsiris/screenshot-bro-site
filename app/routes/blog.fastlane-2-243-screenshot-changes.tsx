import type { Route } from "./+types/blog.fastlane-2-243-screenshot-changes";
import { BlogArticleShell } from "~/components/BlogArticleShell";
import { CodeBlock } from "~/components/CodeBlock";
import { buildBlogPostLinks, buildBlogPostMeta } from "~/config/blog-seo";
import { highlight } from "~/lib/highlight";
import { type LocaleCode } from "~/config/localization";
import { useLoaderData } from "react-router";

const SLUG = "fastlane-2-243-screenshot-changes";

const RELEASE_URL = "https://github.com/fastlane/fastlane/releases/tag/2.243.0";

const CHANGES = [
  {
    tool: "deliver",
    change: "Per-set screenshot sync that deletes extra copies (#30756), bounded processing wait and checksum wait (#30757)",
    action: "Re-run on a staging app first: a sync can now remove screenshots that are not in your local folder.",
  },
  {
    tool: "deliver",
    change: "Uploads screenshots to custom product pages (#30631)",
    action: "Check the deliver docs for the option name before wiring it into a lane.",
  },
  {
    tool: "deliver",
    change: "Supports App Store header and search result images (#30442)",
    action: "Pairs with Apple's Asset Library; see the creative assets post linked below.",
  },
  {
    tool: "deliver",
    change: "Skips a screenshot only when a framed copy exists (#30728); matches file names only when skipping unframed ones (#30692)",
    action: "If you keep raw and _framed files side by side, confirm the right one uploads.",
  },
  {
    tool: "snapshot",
    change: "Retries only the devices that failed (#30764); keeps result bundles from separate device batches (#30697)",
    action: "Faster flaky-simulator recovery; no config change needed.",
  },
  {
    tool: "snapshot / screengrab",
    change: "New report_only option regenerates screenshots.html without running tests (#30788); the report can switch to framed screenshots (#30787)",
    action: "Useful for reviewing a finished run without recapturing.",
  },
  {
    tool: "snapshot",
    change: "Takes screenshots of macOS apps (#30651), with docs (#30694)",
    action: "Relevant if you ship a Mac app and want the same lane for it.",
  },
  {
    tool: "frameit",
    change: "iPad Pro 13-inch (M5) support (#30807); color or gradient Framefile backgrounds (#30842); concurrent_workers (#30734)",
    action: "Add concurrent_workers to a large localized set; a big ImageMagick rework (#30771 to #30780) should also speed it up.",
  },
  {
    tool: "frameit",
    change: "Frames a screenshot when title and keyword are both blank (#30792); warns about unknown Framefile.json keys (#30732)",
    action: "A misspelled key now produces a warning instead of silently doing nothing.",
  },
  {
    tool: "supply",
    change: "New clear_missing_screenshot_types deletes remote screenshot types that have no local files (#30759)",
    action: "Leave it off unless you want Play to mirror your folder exactly.",
  },
  {
    tool: "supply",
    change: "Uploads the framed copy of a screenshot instead of both (#30730); clearer sync_image_upload messages (#30758)",
    action: "If a listing suddenly shows fewer images, this is the first place to look.",
  },
] as const;

const FASTFILE_CHECK = `# Update, then confirm what you are actually running
bundle update fastlane
bundle exec fastlane --version   # expect 2.243.0`;

export async function loader() {
  const locale: LocaleCode = "en";
  return {
    locale,
    code: {
      check: highlight("bash", FASTFILE_CHECK),
    },
  };
}

export const meta: Route.MetaFunction = ({ matches }) =>
  buildBlogPostMeta(SLUG, matches);
export const links: Route.LinksFunction = () => buildBlogPostLinks(SLUG);

export default function BlogPost() {
  const { locale, code } = useLoaderData<typeof loader>();

  return (
    <BlogArticleShell
      slug={SLUG}
      locale={locale}
      tldr="fastlane 2.243.0 (released December 11) is the first release in a while that changes how screenshots are uploaded and deleted. deliver now syncs screenshots per set and removes extra copies, can upload to custom product pages, and supports App Store header and search result images; supply gains clear_missing_screenshot_types; snapshot retries only failed devices and adds report_only; frameit supports the iPad Pro 13-inch (M5) and a concurrent_workers option. Update on a test listing first, because two of the changes delete remote screenshots."
      ctaMessage="Prefer a visual editor over Framefile.json and lanes? Screenshot Bro designs, localizes and uploads the same sets from your Mac."
      ctaHomeLinkLabel="a native App Store screenshot app for Mac"
      seoLinks={[
        {
          href: "/blog/make-and-ship-screenshots-with-fastlane",
          label: "Make and ship screenshots with fastlane",
          description: "the full snapshot, frameit and deliver pipeline these changes apply to.",
        },
        {
          href: "/blog/upload-screenshots-to-app-store-connect",
          label: "Upload screenshots to App Store Connect",
          description: "every upload route compared, fastlane included.",
        },
        {
          href: "/blog/custom-product-pages-app-store-screenshots",
          label: "Custom product pages and screenshots",
          description: "what the new deliver upload target is for.",
        },
        {
          href: "/blog/app-store-creative-assets",
          label: "App Store creative assets",
          description: "the header and search images deliver can now upload.",
        },
        {
          href: "/vs/fastlane-snapshot",
          label: "Screenshot Bro vs fastlane snapshot",
          description: "when capture automation is worth it and when a design tool is faster.",
        },
      ]}
      faqs={[
        {
          question: "What changed for screenshots in fastlane 2.243.0?",
          answer:
            "According to the release notes, deliver syncs screenshots per set and deletes extra copies, uploads screenshots to custom product pages and supports App Store header and search result images. supply adds clear_missing_screenshot_types and uploads the framed copy instead of both. snapshot retries only failed devices and adds report_only. frameit adds iPad Pro 13-inch (M5) support, Framefile gradient backgrounds and concurrent_workers.",
        },
        {
          question: "Can fastlane deliver now delete my App Store screenshots?",
          answer:
            "The release notes say sync_screenshots now syncs per screenshot set and deletes extra copies. If you use that behavior, screenshots on App Store Connect that are not in your local folder can be removed. Test against a non-live version or a throwaway app before running it on a listing you care about.",
        },
        {
          question: "Does frameit support the new iPad Pro?",
          answer:
            "Release 2.243.0 adds support for iPad Pro 13-inch (M5) screenshots. The release notes do not mention iPhone Duo frames in this release; frame support for Duo arrived in 2.242.0 on November 16.",
        },
        {
          question: "How do I check which fastlane version I'm on?",
          answer:
            "Run bundle exec fastlane --version from your project. If you use Bundler, bundle update fastlane pulls the latest release and updates Gemfile.lock.",
        },
      ]}
    >
      <p>
        fastlane <strong>2.243.0</strong> was published on December 11. Most
        point releases are dependency bumps, but this one touches the screenshot
        path in <code>deliver</code>, <code>supply</code>,{" "}
        <code>snapshot</code> and <code>frameit</code>, and two of the changes
        delete things on the store side. This is what changed, what to do about
        it, and what the notes do not tell you. Everything below comes from the{" "}
        <a href={RELEASE_URL} rel="noopener noreferrer">
          2.243.0 release notes
        </a>
        ; I have not run each change against a live listing, so treat the
        behavior descriptions as the maintainers' summary.
      </p>

      <h2>The Changes That Matter for Screenshots</h2>
      <table>
        <thead>
          <tr>
            <th>Tool</th>
            <th>Change (PR)</th>
            <th>What to do</th>
          </tr>
        </thead>
        <tbody>
          {CHANGES.map((c) => (
            <tr key={c.change}>
              <td>{c.tool}</td>
              <td>{c.change}</td>
              <td>{c.action}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>The Two Behavior Changes to Test First</h2>
      <h3>deliver: sync_screenshots deletes extra copies</h3>
      <p>
        The notes say <code>sync_screenshots</code> now syncs per screenshot set
        and deletes extra copies. It also bounds how long it waits for App Store
        Connect to process uploads and waits for checksums, and it names deleted
        screenshots by path in its log. The practical reading: the local folder
        is treated as the source of truth for each set. If a teammate added a
        localized screenshot in App Store Connect by hand and it is not in{" "}
        <code>fastlane/screenshots</code>, it is a candidate for removal. Run it
        on a version you can afford to lose first, then read the log.
      </p>
      <h3>supply: clear_missing_screenshot_types</h3>
      <p>
        This is an opt-in option, so nothing changes unless you set it. When on,
        Google Play screenshot types with no local files are deleted. That is
        handy when you retire a form factor, and dangerous when a CI checkout is
        missing a folder. Also note the separate change that supply now uploads
        the framed copy of a screenshot <em>instead of both</em>: if your Play
        listing used to show raw and framed images, expect only the framed one.
      </p>

      <h2>New Upload Targets</h2>
      <p>
        <code>deliver</code> can now upload screenshots to{" "}
        <a href="/blog/custom-product-pages-app-store-screenshots">
          custom product pages
        </a>{" "}
        and supports App Store header and search result images, the assets Apple
        introduced with the Asset Library in App Store Connect on October 5 (see{" "}
        <a href="/blog/app-store-creative-assets">our creative assets guide</a>).
        The release notes give the capability, not the option names, so read the
        deliver documentation before adding either to a lane. Until you have, an
        existing lane keeps uploading to the default product page as before.
      </p>

      <h2>snapshot and frameit: Faster and Less Flaky</h2>
      <ul>
        <li>
          <strong>Retry only failed devices.</strong> One bad simulator no longer
          reruns the whole matrix, and result bundles from separate device
          batches are kept.
        </li>
        <li>
          <strong>report_only.</strong> Rebuild <code>screenshots.html</code>{" "}
          from an existing run, and flip the report to framed screenshots. It is
          shared with <code>screengrab</code>.
        </li>
        <li>
          <strong>macOS.</strong> snapshot can now capture macOS apps, and
          frameit frames Mac screenshots again.
        </li>
        <li>
          <strong>frameit speed.</strong> A nine-part ImageMagick rework and a
          new <code>concurrent_workers</code> option. If you localize into many
          languages, this is where the minutes are.
        </li>
        <li>
          <strong>Tablet and phone frames.</strong> iPad Pro 13-inch (M5) is
          supported, and landscape iPhone 14, 16 and 17 screenshots now get
          rounded corners.
        </li>
      </ul>

      <h2>Upgrade Checklist</h2>
      <CodeBlock html={code.check} />
      <ol>
        <li>Update on a branch and read the deliver log for any line that says a screenshot was deleted.</li>
        <li>Make sure your local screenshot folders are complete per locale before you let deliver or supply sync.</li>
        <li>Decide whether you keep raw and <code>_framed</code> files together; the framed-copy rules changed in both deliver and supply.</li>
        <li>Add <code>concurrent_workers</code> to frameit if framing is your slowest step.</li>
              </ol>

      <h2>What the Release Notes Do Not Say</h2>
      <p>
        The notes list pull-request titles, not option names or defaults, and
        they do not state whether the per-set deletion is on by default for
        every deliver run. That is why the advice above is to test first. If
        your screenshots are made in a design tool instead of captured by tests,
        the same safety rule applies to any sync: preview what will be added and
        removed before you apply it.
      </p>
    </BlogArticleShell>
  );
}
