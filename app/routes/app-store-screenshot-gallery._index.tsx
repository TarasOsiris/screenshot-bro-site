import { Link } from "react-router";

import type { Route } from "./+types/app-store-screenshot-gallery._index";
import { AppleImage } from "~/components/tools/AppleImage";
import { ToolPage, toolMeta } from "~/components/tools/ToolPage";
import { SITE_NAME, SITE_URL } from "~/config/site";
import { getTool } from "~/config/tools";
import { appleImage, galleryPath, longDate } from "~/lib/store-gallery";
import { loadCategories } from "~/lib/store-gallery.server";

const SLUG = "app-store-screenshot-gallery";

export const meta: Route.MetaFunction = ({ matches }) => toolMeta(matches, SLUG);

export async function loader() {
  const categories = await loadCategories();
  return {
    date: categories[0].date,
    total: categories.reduce((sum, category) => sum + category.apps.length, 0),
    categories: categories.map(({ slug, name, apps }) => ({
      slug,
      name,
      count: apps.length,
      shots: apps.filter((app) => app.h > app.w).slice(0, 4).map((app) => ({ id: app.id, name: app.n, path: app.p[0] })),
    })),
  };
}

export default function GalleryIndex({ loaderData }: Route.ComponentProps) {
  const { categories, date, total } = loaderData;
  const tool = getTool(SLUG);
  return (
    <ToolPage
      slug={SLUG}
      title="App Store screenshot gallery"
      lead={`See the screenshots of ${total.toLocaleString("en-US")} top free apps in ${categories.length} categories. Find out how other apps in your category show their product.`}
      privacy={`Data from the US App Store, ${longDate(date)}. The pictures load from Apple's image server.`}
      extraJsonLd={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: tool.title,
        url: `${SITE_URL}${tool.path}`,
        description: tool.description,
        dateModified: date,
        hasPart: categories.map((category) => ({ "@type": "CollectionPage", name: `${category.name} app screenshots`, url: `${SITE_URL}${galleryPath(category.slug)}` })),
      }}
      related={["app-store-screenshot-statistics", "app-store-screenshot-report", "app-store-screenshot-generator", "app-store-preview"]}
      cta="Do you have an idea for your own set? Design it in the free app."
      tool={
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, i) => (
            <li key={category.slug}>
              <Link to={galleryPath(category.slug)} className="feature-card tool-focus block rounded-3xl p-4">
                <span className="grid grid-cols-4 gap-2">
                  {category.shots.map((shot) => (
                    <AppleImage
                      key={shot.id}
                      src={appleImage(shot.path, 240, 520)}
                      alt=""
                      loading={i < 3 ? "eager" : "lazy"}
                      className="aspect-[9/19.5] w-full rounded-lg bg-ink/5 object-cover object-top"
                    />
                  ))}
                </span>
                <span className="mt-4 flex items-baseline justify-between gap-3 px-1">
                  <span className="font-display text-lg font-semibold text-ink">{category.name}</span>
                  <span className="text-sm text-ink/60">{category.count} apps</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      }
    >
      <h2>How to use the gallery</h2>
      <p>
        Open the category of your app and scroll through the sets. On each category page you can filter by the background color of the
        first screenshot, by the number of screenshots and by connected designs. In a connected design, one picture continues from
        one screenshot to the next.
      </p>
      <p>
        Look for what is common, and then decide if you want to look the same or different. For example, when most sets in a category
        are dark, a light first screenshot is easy to see in the search results. The{" "}
        <Link to="/app-store-screenshot-statistics">screenshot statistics</Link> give the numbers for each category.
      </p>
      <h2>Where the pictures come from</h2>
      <p>
        The list is the top free chart of each category in the US App Store on {longDate(date)}. The pictures come from the public
        listings and load from Apple's servers. {SITE_NAME} does not own them and does not say that these apps use {SITE_NAME}. If you
        own an app and want it removed from the gallery, <Link to="/support">write to us</Link>.
      </p>
    </ToolPage>
  );
}
