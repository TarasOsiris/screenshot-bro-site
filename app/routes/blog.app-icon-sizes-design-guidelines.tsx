import { ToolCallout } from "~/components/tools/ToolCallout";
import type { Route } from "./+types/blog.app-icon-sizes-design-guidelines";
import { BlogArticleShell } from "~/components/BlogArticleShell";
import { buildBlogPostLinks, buildBlogPostMeta } from "~/config/blog-seo";
import { type LocaleCode } from "~/config/localization";
import { useLoaderData } from "react-router";

const SLUG = "app-icon-sizes-design-guidelines";

const HIG = "https://developer.apple.com/design/human-interface-guidelines/app-icons";
const ICON_COMPOSER = "https://developer.apple.com/documentation/xcode/creating-your-app-icon-using-icon-composer";
const ASSET_CATALOG = "https://developer.apple.com/documentation/xcode/configuring-your-app-icon";
const PLAY_ICON = "https://developer.android.com/distribute/google-play/resources/icon-design-specifications";
const PLAY_ASSETS = "https://support.google.com/googleplay/android-developer/answer/9866151";
const ADAPTIVE = "https://developer.android.com/develop/ui/compose/system/icon_design_adaptive";

const ICON_SIZES = [
  { use: "App Store, iPhone, iPad and Mac", size: "1024 × 1024 px", format: "Icon Composer file, or an opaque PNG", mask: "The system cuts a rounded rectangle" },
  { use: "Google Play listing", size: "512 × 512 px", format: "32-bit PNG, maximum 1,024 KB", mask: "Google Play cuts corners of 30%" },
  { use: "Android app (adaptive icon)", size: "108 × 108 dp", format: "Two layers, and one layer in one color", mask: "Each launcher has its own shape" },
  { use: "Apple Watch", size: "1088 × 1088 px", format: "Icon Composer file. In an asset catalog, one PNG of 1024 × 1024 px.", mask: "Circle" },
  { use: "Apple Vision Pro", size: "1024 × 1024 px", format: "Background and 1 or 2 more layers", mask: "Circle" },
  { use: "Apple TV", size: "800 × 480 px", format: "2 to 5 layers", mask: "Rounded rectangle" },
] as const;

const ANDROID_DENSITIES = [
  { density: "mdpi", launcher: 48, layer: 108 },
  { density: "hdpi", launcher: 72, layer: 162 },
  { density: "xhdpi", launcher: 96, layer: 216 },
  { density: "xxhdpi", launcher: 144, layer: 324 },
  { density: "xxxhdpi", launcher: 192, layer: 432 },
] as const;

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
      tldr="The App Store icon is 1024 × 1024 px, square, with no transparent parts and no rounded corners. The Google Play icon is 512 × 512 px, a 32-bit PNG of up to 1,024 KB, also a full square. For iOS 26 and later, Apple recommends a layered icon from Icon Composer, but one flat PNG still works."
      ctaMessage="The icon is ready. Make the screenshots for the App Store and Google Play next, in Screenshot Bro."
      seoLinks={[
        {
          href: "/blog/app-store-screenshot-sizes",
          label: "App Store screenshot sizes",
          description: "the sizes for every iPhone, iPad, Mac and Apple Watch.",
        },
        {
          href: "/blog/google-play-store-listing-graphics-checklist",
          label: "Google Play graphics checklist",
          description: "the icon, feature graphic and screenshots in one list.",
        },
        {
          href: "/blog/submit-app-to-app-store",
          label: "Submit an app to the App Store",
          description: "the steps after your icon is in the build.",
        },
      ]}
      faqs={[
        {
          question: "Do I upload the icon in App Store Connect?",
          answer:
            "No. Apple takes the App Store icon from your build. To change the icon of a live app, upload a new version and submit it for review. On Google Play it is different: you upload the 512 × 512 px icon in the store listing, separate from the app.",
        },
        {
          question: "Can the App Store icon be a JPEG?",
          answer:
            "Use a PNG. It keeps flat colors and sharp edges clean, and Xcode uses it in the asset catalog. Save it with no alpha channel.",
        },
        {
          question: "Can I put text in the icon?",
          answer:
            "Apple recommends text only if it is an essential part of your brand. The icon can be as small as a fingernail, and people see the name of the app next to it. A single letter usually works better than a word.",
        },
        {
          question: "Do I need a dark and a tinted icon for iOS?",
          answer:
            "You do not have to make them. If you do not, the system makes them from your icon. Look at the result in Icon Composer or on a device before you accept it.",
        },
      ]}
    >
      <h2>App icon sizes for the App Store and Google Play</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Icon</th>
            <th scope="col">Size</th>
            <th scope="col">Format</th>
            <th scope="col">Shape</th>
          </tr>
        </thead>
        <tbody>
          {ICON_SIZES.map((row) => (
            <tr key={row.use}>
              <td>{row.use}</td>
              <td>{row.size}</td>
              <td>{row.format}</td>
              <td>{row.mask}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Checked on December 30, 2026 in Apple&apos;s{" "}
        <a href={HIG}>Human Interface Guidelines</a>, the{" "}
        <a href={PLAY_ICON}>Google Play icon specification</a>, Google&apos;s{" "}
        <a href={PLAY_ASSETS}>preview asset rules</a> and the{" "}
        <a href={ADAPTIVE}>adaptive icon guide</a>.
      </p>

      <ToolCallout tool="app-icon-generator">
        Turn one square picture into the iOS, Android, Google Play and web icon files. It also shows how each platform cuts the icon.
      </ToolCallout>

      <h2>Which part of the icon stays visible</h2>
      <p>
        You always deliver a full square. The platform cuts it. The same square
        loses a different part on each one, so keep the important shape inside
        the smallest area.
      </p>
      <figure className="my-8">
        <svg viewBox="0 0 660 240" role="img" aria-labelledby="mask-title mask-desc" className="h-auto w-full text-ink">
          <title id="mask-title">How the App Store, Google Play and an Android launcher cut a square icon</title>
          <desc id="mask-desc">
            Three equal squares. The App Store cuts a rounded rectangle, Google Play cuts corners with a radius of 30 percent, and an Android
            launcher can cut the center 72 of 108 dp to a circle. The safe area of the adaptive icon is the center circle of 66 dp.
          </desc>
          <g fill="none" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="4 4">
            <rect x="20" y="14" width="170" height="170" />
            <rect x="245" y="14" width="170" height="170" />
            <rect x="470" y="14" width="170" height="170" />
          </g>
          <g className="text-accent" fill="currentColor" fillOpacity="0.2" stroke="currentColor">
            <rect x="20" y="14" width="170" height="170" rx="38" />
            <rect x="245" y="14" width="170" height="170" rx="51" />
            <circle cx="555" cy="99" r="56.7" />
          </g>
          <circle cx="555" cy="99" r="52" fill="none" stroke="currentColor" strokeDasharray="3 3" />
          <g fill="currentColor" fontSize="14" textAnchor="middle">
            <text x="105" y="208">App Store</text>
            <text x="105" y="228" fillOpacity="0.65" fontSize="13">Rounded rectangle</text>
            <text x="330" y="208">Google Play</text>
            <text x="330" y="228" fillOpacity="0.65" fontSize="13">Corner radius 30%</text>
            <text x="555" y="208">Android launcher</text>
            <text x="555" y="228" fillOpacity="0.65" fontSize="13">Safe area 66 of 108 dp</text>
          </g>
        </svg>
        <figcaption className="mt-2 text-sm text-ink/60">
          The dashed square is your file. The drawing of the App Store corner is approximate.
        </figcaption>
      </figure>

      <h2>App Store icon guidelines</h2>
      <ul>
        <li>
          <strong>Deliver a square with no mask.</strong> If you round the
          corners yourself, people can see a second edge.
        </li>
        <li>
          <strong>Do not draw shadows and shine.</strong> On iOS 26 and later the
          system adds them to the layers.
        </li>
        <li>
          <strong>Use one simple idea in the center.</strong> Apple prefers
          drawings to photos, and tells you to leave out interface parts and
          pictures of its devices.
        </li>
        <li>
          <strong>Use sRGB or Display P3.</strong> For a gray icon, use Gray Gamma
          2.2. Display P3 is not available for Vision Pro.
        </li>
        <li>
          <strong>Do not use a black background on Apple Watch.</strong> The icon
          disappears into the display.
        </li>
        <li>
          <strong>Give each alternate icon its own dark, clear and tinted
          versions.</strong>
        </li>
      </ul>

      <h2>Icon Composer or a flat PNG?</h2>
      <p>
        Apple now describes two formats. A flat picture is one PNG. A layered icon
        is an <a href={ICON_COMPOSER}>Icon Composer</a> file, and the system uses its
        layers for the Liquid Glass effect and for the six looks of an icon:
        default, dark, clear light, clear dark, tinted light and tinted dark.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col"></th>
            <th scope="col">Flat PNG</th>
            <th scope="col">Icon Composer file</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Files to make</td>
            <td>One of 1024 × 1024 px</td>
            <td>SVG or PNG layers, in up to four groups</td>
          </tr>
          <tr>
            <td>Liquid Glass</td>
            <td>The system divides the picture into two layers. Only large, simple shapes get the effect.</td>
            <td>You set the effect for each layer</td>
          </tr>
          <tr>
            <td>Dark, clear and tinted</td>
            <td>Automatic, or your own dark and tinted PNG</td>
            <td>You control each one</td>
          </tr>
          <tr>
            <td>Older iOS versions</td>
            <td>The same picture</td>
            <td>Xcode makes flat pictures from the file</td>
          </tr>
          <tr>
            <td>Platforms</td>
            <td>All, but tvOS and visionOS need layers</td>
            <td>iPhone, iPad, Mac and Apple Watch</td>
          </tr>
          <tr>
            <td>A good choice if</td>
            <td>Your icon has many details, or you have no vector file</td>
            <td>Your icon is one or two simple shapes on a background</td>
          </tr>
        </tbody>
      </table>
      <p>To make a layered icon:</p>
      <ol>
        <li>Draw on a 1024 × 1024 px canvas (1088 × 1088 px for Apple Watch). Put the background and each shape in a separate layer.</li>
        <li>Change text to outlines and export the layers as SVG. Use PNG for parts that SVG cannot hold.</li>
        <li>Put the layers in Icon Composer and look at all six versions.</li>
        <li>Add the file to your Xcode project and give it the name of the app icon in the target settings. It replaces the icon in the asset catalog.</li>
      </ol>
      <p>
        If you keep the flat picture, one 1024 × 1024 px file in the{" "}
        <a href={ASSET_CATALOG}>asset catalog</a> is enough for iPhone and iPad.
        Xcode makes the smaller sizes. A Mac app needs a file for each size. A dark version has a transparent
        background, and a tinted version is grayscale. The dark version is the
        only flat iOS icon that can be transparent.
      </p>

      <h2>Fix “Invalid large app icon”</h2>
      <p>
        The full text is: “The large app icon in the asset catalog can&apos;t be
        transparent or contain an alpha channel”, with the code ITMS-90717. The
        cause is in the file that Xcode puts in the build.
      </p>
      <ul>
        <li>
          <strong>Flat PNG:</strong> the picture has an alpha channel, also if
          every pixel is opaque. On a Mac, run{" "}
          <code>sips -g hasAlpha icon.png</code>. If the answer is “yes”, export
          again with no transparency. Our{" "}
          <a href="/tools/app-icon-generator">icon generator</a> makes iOS files with
          no alpha channel.
        </li>
        <li>
          <strong>Icon Composer file:</strong> developers reported this error
          with Xcode 26 test versions in 2025. In{" "}
          <a href="https://developer.apple.com/forums/thread/795411">
            the thread on the Apple forums
          </a>
          , some of them could upload after they turned off Blur for a group with
          a shape near the edge. Apple did not confirm the cause there. Install
          the current Xcode first, then try this.
        </li>
      </ul>

      <h2>Google Play icon guidelines</h2>
      <ul>
        <li>
          <strong>Use the full 512 × 512 px square.</strong> Google adds the
          corners with a radius of 30% and the shadow. Do not add your own.
        </li>
        <li>
          <strong>Fill the background.</strong> The format permits transparency,
          but Google Play shows its own background color through it.
        </li>
        <li>
          <strong>Keep a logo inside 384 × 384 px.</strong> This is the size of the
          keyline grid in the middle of the icon.
        </li>
        <li>
          <strong>No ranking, price or category words.</strong> Google does not
          want “#1”, “Sale” or a store badge in the icon.
        </li>
      </ul>

      <h2>Android app icon sizes</h2>
      <p>
        The icon on the phone is a different file from the icon in the store. A
        modern Android app has an adaptive icon: a foreground layer and a
        background layer of 108 × 108 dp. Keep the logo between 48 and 66 dp.
        The outer 18 dp on each side are for the mask and for movement effects.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Density</th>
            <th scope="col">Launcher icon, 48 dp</th>
            <th scope="col">Adaptive layer, 108 dp</th>
          </tr>
        </thead>
        <tbody>
          {ANDROID_DENSITIES.map((row) => (
            <tr key={row.density}>
              <td>{row.density}</td>
              <td>{row.launcher} × {row.launcher} px</td>
              <td>{row.layer} × {row.layer} px</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Add a third layer in one color. Android 13 and later use it for themed
        icons. If you leave it out, versions from Android 16 QPR2 make a themed
        icon themselves, and you do not control the result.
      </p>

      <h2>Check the icon before you upload it</h2>
      <ol>
        <li>Make it 40 px wide on your display. Can you say in one word what it shows?</li>
        <li>Put it on a white, a black and a colored background.</li>
        <li>Search for your main keyword in the store and put your icon between the first ten results. If it looks like its neighbors, change the color first.</li>
        <li>
          Look at it next to your name and screenshots in the{" "}
          <a href="/tools/app-store-preview">listing preview</a>.
        </li>
      </ol>
    </BlogArticleShell>
  );
}
