import type { Route } from "./+types/blog.iphone-ipad-app-store-screenshots";
import { BlogArticleShell } from "~/components/BlogArticleShell";
import { buildBlogPostLinks, buildBlogPostMeta } from "~/config/blog-seo";
import { type LocaleCode } from "~/config/localization";
import { APPLE_SIZES_URL } from "~/config/store-sizes";
import { useLoaderData } from "react-router";

const SLUG = "iphone-ipad-app-store-screenshots";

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
      tldr="An iPhone app needs a 6.3-inch set and a 6.9-inch (or 6.5-inch) set. An app that also runs on iPad needs a 13-inch iPad set too, and it must show the iPad layout. If your iPad app is the same as the iPhone app with more space, keep the headlines and change only the pictures. If it has a sidebar, split view or Apple Pencil, plan a different set."
      ctaMessage="Make the iPhone set and the iPad set in one project, and export both at the exact sizes from Screenshot Bro."
      seoLinks={[
        {
          href: "/blog/app-store-screenshot-sizes",
          label: "App Store screenshot sizes",
          description: "the pixel sizes for every Apple display.",
        },
        {
          href: "/blog/upload-screenshots-to-app-store-connect",
          label: "Upload screenshots to App Store Connect",
          description: "the steps for each set, with Media Manager.",
        },
        {
          href: "/blog/app-store-screenshots-not-showing",
          label: "App Store screenshots do not show",
          description: "what to check when a set is missing in the store.",
        },
      ]}
      faqs={[
        {
          question: "Can I upload iPhone screenshots for iPad?",
          answer:
            "No. The iPad display does not accept the iPhone pixel sizes, and Apple does not scale an iPhone set to iPad. An iPhone picture inside an iPad frame has the correct size, but it does not show the app as it is on iPad, which is what App Review looks for.",
        },
        {
          question: "Do I need a new set for the iPhone 18 Pro?",
          answer:
            "No. The iPhone 18 Pro uses the 6.3-inch size and the iPhone 18 Pro Max uses the 6.9-inch size, the same as the 17 Pro and the 17 Pro Max.",
        },
        {
          question: "Can an iPad set be landscape and the iPhone set portrait?",
          answer:
            "Yes. Each display has its own pictures, and Apple lists both orientations for it. Use the orientation in which people hold that device with your app.",
        },
      ]}
    >
      <p>
        This page helps you decide which sets to make. It does not list every
        size. For the numbers, see{" "}
        <a href="/blog/app-store-screenshot-sizes">
          App Store screenshot sizes
        </a>
        .
      </p>

      <h2>Which sets does your app need?</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Your app</th>
            <th scope="col">Sets to make</th>
            <th scope="col">Pictures to design</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>iPhone only</td>
            <td>6.3-inch and 6.9-inch</td>
            <td>One design, two exports</td>
          </tr>
          <tr>
            <td>iPhone and iPad, same layout</td>
            <td>6.3-inch, 6.9-inch and iPad 13-inch</td>
            <td>One story, with new screenshots from the iPad</td>
          </tr>
          <tr>
            <td>iPhone and iPad, different layout</td>
            <td>6.3-inch, 6.9-inch and iPad 13-inch</td>
            <td>Two designs. The iPad set starts with what only the iPad has.</td>
          </tr>
          <tr>
            <td>iPad only</td>
            <td>iPad 13-inch</td>
            <td>One design, usually landscape</td>
          </tr>
          <tr>
            <td>Uses the iOS 27.1 SDK or later, from April 2027</td>
            <td>
              Also the two <a href="/blog/iphone-duo-app-store-screenshots">iPhone Duo</a>{" "}
              sets
            </td>
            <td>The open display needs its own layout</td>
          </tr>
        </tbody>
      </table>
      <p>
        The rules are from Apple&apos;s{" "}
        <a href={APPLE_SIZES_URL}>screenshot specifications</a>, read on
        December 30, 2026. Apple scales these sets for smaller displays. You can
        have 1 to 10 pictures for each display and each language.
      </p>

      <h2>“You must upload a screenshot for…”: what the message means</h2>
      <p>
        App Store Connect shows this message when you submit a version and a
        required set is empty. The name in the message is the class of the
        display, not a phone model, and that makes it hard to understand.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Name in App Store Connect</th>
            <th scope="col">Display</th>
            <th scope="col">Size to upload</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>iPhone with Dynamic Island (medium display)</td>
            <td>6.3-inch: iPhone 18 Pro, 17, 16, 15</td>
            <td>1206 × 2622 or 1179 × 2556</td>
          </tr>
          <tr>
            <td>iPhone with Dynamic Island (large display)</td>
            <td>6.9-inch: iPhone 18 Pro Max, Air, 16 Plus</td>
            <td>1320 × 2868, 1290 × 2796 or 1260 × 2736</td>
          </tr>
          <tr>
            <td>iPhone with Face ID (large display)</td>
            <td>6.5-inch: iPhone 14 Plus, 13 Pro Max, 11</td>
            <td>1284 × 2778 or 1242 × 2688</td>
          </tr>
          <tr>
            <td>iPad 13-inch display</td>
            <td>13-inch iPad Pro and iPad Air</td>
            <td>2064 × 2752 or 2048 × 2732</td>
          </tr>
        </tbody>
      </table>
      <p>
        If your picture is 6.9-inch and the message asks for the medium display,
        you do not need a new design. Export the same one at 1206 × 2622 px. The
        two shapes are almost equal: the width is 46.0% of the height in both.
        If you get the iPad message for an app that you do not want on iPad,
        look at the supported destinations of the target in Xcode.
      </p>

      <h2>Same pictures or different pictures?</h2>
      <p>Answer these questions for the main screen of your iPad app:</p>
      <ol>
        <li>Is there a sidebar or a second column that the iPhone does not have?</li>
        <li>Can people use Apple Pencil, a keyboard or two windows for the main task?</li>
        <li>Do people hold the iPad in landscape when they use the app?</li>
        <li>Does the iPad show in one screen what needs two or three screens on the iPhone?</li>
      </ol>
      <p>
        If you have no “yes”, keep the order and the headlines of the iPhone set.
        Take new screenshots on the iPad and put them in the same design. If you
        have one “yes”, change the first picture to show that difference. If you
        have two or more, make a separate iPad set, because the person who looks
        for an iPad app wants to see exactly this.
      </p>

      <h2>Make an iPad set from an iPhone set</h2>
      <p>
        An iPhone picture is tall and narrow, with a width of 46% of its height.
        An iPad picture is 75%. If you only scale the design, you get large empty
        areas on the left and the right.
      </p>
      <ul>
        <li>
          <strong>Headline:</strong> write it on one line on the iPad. Two short
          lines on the iPhone become one wide line.
        </li>
        <li>
          <strong>Device:</strong> show the full iPad. The wide shape has space
          for it, and the full layout is the reason for the set.
        </li>
        <li>
          <strong>Content:</strong> put real data in the lists. An empty detail
          view fills half of an iPad screen.
        </li>
        <li>
          <strong>Landscape:</strong> use 2752 × 2064 px. Fewer pictures fit in
          the row on the product page, so the first one must explain the app.
        </li>
      </ul>

      <h2>Mistakes with iPad screenshots</h2>
      <ul>
        <li>
          An iPhone screenshot in an iPad frame. It shows people that the app has
          no iPad layout.
        </li>
        <li>An empty sidebar, or a detail view with “Select an item”.</li>
        <li>The same ten pictures as on the iPhone, when three good ones are enough.</li>
        <li>Translated iPhone pictures with an iPad set that is only in English.</li>
      </ul>
      <p>
        When the pictures are ready, the free{" "}
        <a href="/tools/app-store-screenshot-generator">
          screenshot generator
        </a>{" "}
        can put them in frames at the iPhone and iPad sizes. The{" "}
        <a href="/tools/app-store-screenshot-size-checker">size checker</a>{" "}
        tells you which display each file fits.
      </p>
    </BlogArticleShell>
  );
}
