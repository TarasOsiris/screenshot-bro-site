import type { Route } from "./+types/tools._index";
import { ContentLayout } from "~/components/ContentLayout";
import { BlogCTA } from "~/components/BlogCTA";
import { JsonLd, PageHeader, ToolCard, pageMeta } from "~/components/tools/ToolPage";
import { buildBreadcrumbJsonLd } from "~/config/meta";
import { SITE_URL } from "~/config/site";
import { TOOLS, type Tool } from "~/config/tools";

const TITLE = "Free App Store and Google Play Tools";
const DESCRIPTION =
  "Free browser tools for app developers: make and check store screenshots, app icons and feature graphics, preview your listing and browse top app screenshots.";

export const meta: Route.MetaFunction = ({ matches }) =>
  pageMeta(matches, { path: "/tools", title: TITLE, description: DESCRIPTION, image: "tools" });

const GROUPS: { group: Tool["group"]; title: string; text: string }[] = [
  { group: "Make", title: "Make store pictures", text: "Files at the exact sizes that App Store Connect and the Play Console accept." },
  { group: "Check", title: "Check your listing", text: "Find problems before the review does, and see what people see in the store." },
  { group: "Learn", title: "Learn from the top charts", text: "Current screenshots and measured data from the top free apps." },
];

export default function ToolsIndex() {
  return (
    <ContentLayout>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Tools", path: "/tools" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: TITLE,
          numberOfItems: TOOLS.length,
          itemListElement: TOOLS.map((tool, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: tool.title,
            url: `${SITE_URL}${tool.path}`,
          })),
        }}
      />
      <div className="mx-auto max-w-6xl">
        <PageHeader
          eyebrow="Free tools"
          title="Tools for your store listing"
          lead="Make the pictures, check the sizes and see how your app looks next to the top apps. All tools are free and need no account."
        />
        {GROUPS.map(({ group, title, text }) => (
          <section key={group} className="mt-14">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">{title}</h2>
            <p className="mt-1.5 text-ink/60">{text}</p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TOOLS.filter((tool) => tool.group === group).map((tool) => (
                <li key={tool.slug}><ToolCard tool={tool} /></li>
              ))}
            </ul>
          </section>
        ))}
        <div className="mx-auto max-w-3xl">
          <BlogCTA message="Do you want the full editor? Design, translate and upload your screenshots in the free app." />
        </div>
      </div>
    </ContentLayout>
  );
}
