import { Link } from "react-router";

import type { Route } from "./+types/tools.app-icon-generator";
import { IconGenerator } from "~/components/tools/IconGenerator";
import { ToolPage, toolMeta, type ToolFaq } from "~/components/tools/ToolPage";

const SLUG = "app-icon-generator";

export const meta: Route.MetaFunction = ({ matches }) => toolMeta(matches, SLUG);

const FAQS: ToolFaq[] = [
  {
    question: "What size must an app icon be?",
    answer: "For iPhone, iPad and the App Store: 1024 × 1024 px, square and opaque. For the Google Play listing: 512 × 512 px, a 32-bit PNG of up to 1024 KB. The Android app itself needs an adaptive icon with a foreground and a background layer of 108 × 108 dp.",
  },
  {
    question: "Do I add the round corners myself?",
    answer: "No. iOS and Google Play cut the corners. If your picture already has round corners, you can see a second edge in the icon. Use a full square.",
  },
  {
    question: "Do I need all the iOS sizes?",
    answer: "Usually not. Current Xcode versions make the smaller sizes from one 1024 px picture. Select “Each size” only if your project uses the older format of the icon set.",
  },
  {
    question: "Can I use the icons in Flutter, React Native or Expo?",
    answer: "Yes. The ZIP file has a README with the folder for each project type. For Expo, there are two files and the settings for app.json.",
  },
  {
    question: "Does this make layered icons for Liquid Glass?",
    answer: "No. Layered icons need separate parts of the drawing. Use Apple's Icon Composer for them. The 1024 px file from this page is a flat icon.",
  },
];

export default function IconGeneratorPage() {
  return (
    <ToolPage
      slug={SLUG}
      title="App icon generator"
      lead="Turn one picture into the icon files for iOS, Android, Google Play and the web. See how each platform cuts it before you download."
      tool={<IconGenerator />}
      faqs={FAQS}
      sources={[
        { label: "Apple: Human Interface Guidelines, App icons", href: "https://developer.apple.com/design/human-interface-guidelines/app-icons" },
        { label: "Android: Google Play icon design specifications", href: "https://developer.android.com/distribute/google-play/resources/icon-design-specifications" },
        { label: "Android: Adaptive icons", href: "https://developer.android.com/develop/ui/views/launch/icon_design_adaptive" },
      ]}
      related={["app-store-preview", "app-store-screenshot-generator", "google-play-feature-graphic-maker", "app-store-screenshot-size-checker"]}
      cta="The icon is ready. Now make the screenshots in the free app."
    >
      <h2>What is in the ZIP file</h2>
      <ul>
        <li><strong>iOS:</strong> <code>AppIcon.appiconset</code> with its <code>Contents.json</code>. The files have no alpha channel.</li>
        <li><strong>Android:</strong> <code>ic_launcher</code>, <code>ic_launcher_round</code> and the adaptive foreground in five densities, with the XML files and the background color.</li>
        <li><strong>Google Play:</strong> one 512 × 512 px PNG file.</li>
        <li><strong>Web:</strong> <code>favicon.ico</code> with 16, 32 and 48 px, <code>apple-touch-icon.png</code>, two app icons, one maskable icon and a manifest.</li>
      </ul>
      <h2>Make an icon that people see</h2>
      <p>
        Look at the 29 pt and 20 pt previews. If you cannot see what the icon shows, remove detail. Keep the important part in the center,
        because Android can cut the icon to a circle. For all sizes and rules, read{" "}
        <Link to="/blog/app-icon-sizes-design-guidelines">app icon sizes and design guidelines</Link>. To see the icon in the
        store, use the <Link to="/tools/app-store-preview">listing preview</Link>.
      </p>
    </ToolPage>
  );
}
