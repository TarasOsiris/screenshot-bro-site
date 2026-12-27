import { useState } from "react";
import { Link, data, useSearchParams, type ShouldRevalidateFunctionArgs } from "react-router";

import type { Route } from "./+types/app-store-screenshot-gallery.category";
import { BlogCTA } from "~/components/BlogCTA";
import { ContentLayout } from "~/components/ContentLayout";
import { AppleImage } from "~/components/tools/AppleImage";
import { StatTile } from "~/components/tools/Charts";
import { Choice, Field } from "~/components/tools/ui";
import { JsonLd, PageHeader, pageMeta } from "~/components/tools/ToolPage";
import { Button } from "~/components/ui/Button";
import { buildBreadcrumbJsonLd } from "~/config/meta";
import { SITE_URL } from "~/config/site";
import { COLOR_NAMES, appleImage, galleryPath, listingUrl, longDate, type GalleryApp } from "~/lib/store-gallery";
import { loadCategory, loadSummaries } from "~/lib/store-gallery.server";

export async function loader({ params }: Route.LoaderArgs) {
  const category = await loadCategory(params.category);
  if (!category) throw data("Not found", { status: 404 });
  const { all, categories } = await loadSummaries();
  return {
    category,
    all,
    summary: categories.find((item) => item.slug === category.slug)!,
    categories: categories.map(({ slug, name }) => ({ slug, name })),
  };
}

// The filters are in the query string, and they need no new data.
export const shouldRevalidate = ({ currentParams, nextParams }: ShouldRevalidateFunctionArgs) =>
  currentParams.category !== nextParams.category;

const pageTitle = (name: string, count: number) => `${name} App Screenshots: Top ${count} App Store Examples`;

export const meta: Route.MetaFunction = ({ matches, loaderData }) => {
  if (!loaderData) return [];
  const { category, summary } = loaderData;
  return pageMeta(matches, {
    path: galleryPath(category.slug),
    title: pageTitle(category.name, category.apps.length),
    description: `See the App Store screenshots of the top ${category.apps.length} free ${category.name} apps. The median app shows ${summary.median} screenshots. Filter by color, count and connected designs.`,
    image: "app-store-screenshot-gallery",
  });
};

const PAGE = 25;
const COUNTS = [
  { id: "any", label: "Any number" },
  { id: "short", label: "1 to 5" },
  { id: "medium", label: "6 to 9" },
  { id: "all", label: "All 10" },
] as const;
const STYLES = [
  { id: "any", label: "All designs" },
  { id: "connected", label: "Connected" },
  { id: "landscape", label: "Landscape" },
] as const;

const pick = <T extends string>(value: string | null, options: readonly { id: T }[]) =>
  options.find((option) => option.id === value)?.id ?? options[0].id;

export default function GalleryCategoryPage({ loaderData }: Route.ComponentProps) {
  // A key per category: the number of visible apps starts again on each page.
  return <CategoryPage key={loaderData.category.slug} {...loaderData} />;
}

function CategoryPage({ category, summary, all, categories }: Route.ComponentProps["loaderData"]) {
  const [params, setParams] = useSearchParams();
  const [visible, setVisible] = useState(PAGE);
  const color = COLOR_NAMES.find((name) => name === params.get("color")) ?? "any";
  const count = pick(params.get("count"), COUNTS);
  const design = pick(params.get("design"), STYLES);

  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value === "any") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true, preventScrollReset: true });
    setVisible(PAGE);
  };

  const inCount = (total: number) =>
    count === "any" || (count === "all" ? total === 10 : count === "short" ? total <= 5 : total >= 6 && total <= 9);
  const apps = category.apps.filter(
    (app) =>
      (color === "any" || app.c === color) &&
      inCount(app.p.length) &&
      (design === "any" || (design === "connected" ? app.j > 0 : app.w > app.h)),
  );
  const { name } = category;
  const compare = (own: number, other: number) => (Math.abs(own - other) < 2 ? "about the same as" : own > other ? "more than" : "less than");

  return (
    <ContentLayout>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Tools", path: "/tools" },
          { name: "Screenshot gallery", path: "/app-store-screenshot-gallery" },
          { name, path: galleryPath(category.slug) },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: pageTitle(name, category.apps.length),
          url: `${SITE_URL}${galleryPath(category.slug)}`,
          dateModified: category.date,
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: category.apps.length,
            itemListElement: category.apps.slice(0, PAGE).map((app) => ({ "@type": "ListItem", position: app.k, name: app.n, url: listingUrl(app) })),
          },
        }}
      />
      <div className="mx-auto max-w-6xl">
        <PageHeader
          eyebrow={<Link to="/app-store-screenshot-gallery" className="hover:text-ink">Screenshot gallery</Link>}
          title={`${name} app screenshots`}
          lead={`The current App Store screenshots of the top ${category.apps.length} free ${name} apps in the US.`}
          note={`Top free chart of ${longDate(category.date)}. The pictures load from Apple's image server.`}
        />

        <section aria-label="Numbers for this category" className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatTile value={String(summary.median)} label={`screenshots in the median app. All categories: ${all.median}`} />
          <StatTile value={`${Math.round(summary.dark)}%`} label={`have a dark first screenshot. All categories: ${Math.round(all.dark)}%`} />
          <StatTile value={`${Math.round(summary.colors[summary.topColor])}%`} label={`start with ${summary.topColor}, the most common background here`} />
          <StatTile value={`${Math.round(summary.connected)}%`} label={`connect two screenshots (minimum value). All categories: ${Math.round(all.connected)}%`} />
        </section>

        <section aria-label="Filters" className="soft-panel mt-6 grid gap-5 rounded-2xl p-5 lg:grid-cols-[minmax(0,14rem)_auto_auto] lg:gap-8">
          <Field label="Background color">
            {(id) => (
              <select id={id} className="tool-input" value={color} onChange={(event) => setFilter("color", event.target.value)}>
                <option value="any">Any color</option>
                {COLOR_NAMES.map((item) => <option key={item} value={item}>{item[0].toUpperCase() + item.slice(1)}</option>)}
              </select>
            )}
          </Field>
          <Choice label="Number of screenshots" options={COUNTS} value={count} onChange={(value) => setFilter("count", value)} />
          <Choice label="Design" options={STYLES} value={design} onChange={(value) => setFilter("design", value)} />
        </section>

        <h2 className="sr-only">Apps in this chart</h2>
        <p className="mt-5 text-sm text-ink/60" aria-live="polite">
          {apps.length === 1 ? "1 app" : `${apps.length} apps`} of {category.apps.length}
        </p>

        {apps.length ? (
          <ul className="mt-3 space-y-5">
            {apps.slice(0, visible).map((app, i) => <AppRow key={app.id} app={app} eager={i < 2} />)}
          </ul>
        ) : (
          <div className="soft-panel mt-3 rounded-2xl p-8 text-center">
            <p className="text-ink/75">No app in this chart matches all the filters.</p>
            <Button variant="secondary" size="sm" className="mt-4" onClick={() => setParams({}, { replace: true, preventScrollReset: true })}>
              Remove the filters
            </Button>
          </div>
        )}
        {visible < apps.length ? (
          <div className="mt-8 text-center">
            <Button variant="secondary" onClick={() => setVisible(visible + PAGE)}>
              Show {Math.min(PAGE, apps.length - visible)} more apps
            </Button>
          </div>
        ) : null}

        <div className="mx-auto max-w-3xl">
          <div className="prose-policy mt-16">
            <h2>What the top {name} apps do</h2>
            <p>
              The median {name} app shows {summary.median} screenshots, and {Math.round(summary.all10)}% of the apps use all 10 places.
              That is {compare(summary.all10, all.all10)} the average of all categories ({Math.round(all.all10)}%).
            </p>
            <p>
              The most common background of the first screenshot is {summary.topColor} ({Math.round(summary.colors[summary.topColor])}% of the
              apps). {Math.round(summary.dark)}% of the first screenshots are dark, {compare(summary.dark, all.dark)} the average of{" "}
              {Math.round(all.dark)}%. {Math.round(summary.ipad)}% of the apps also have iPad screenshots.
            </p>
            <p>
              To compare your own app with this chart, use the <Link to="/tools/app-store-screenshot-report">screenshot report</Link>. The{" "}
              <Link to="/app-store-screenshot-statistics">screenshot statistics</Link> show all categories and explain how the
              numbers were measured.
            </p>
          </div>
          <BlogCTA message={`Make a set for your own ${name} app in the free editor.`} />
        </div>

        <nav aria-label="Other categories" className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink">Other categories</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {categories.filter((item) => item.slug !== category.slug).map((item) => (
              <li key={item.slug}>
                <Link to={galleryPath(item.slug)} className="soft-pill inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-ink/75 hover:text-ink">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </ContentLayout>
  );
}

function AppRow({ app, eager }: { app: GalleryApp; eager: boolean }) {
  const landscape = app.w > app.h;
  const [boxWidth, boxHeight] = landscape ? [1000, 460] : [360, 780];
  return (
    <li className="soft-panel rounded-3xl p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <AppleImage src={appleImage(app.i, 128, 128)} alt="" width={48} height={48} className="h-12 w-12 flex-none rounded-xl" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display font-semibold text-ink">{app.n}</h3>
          <p className="truncate text-sm text-ink/60">{app.s}</p>
        </div>
        <span title={`Background: ${app.c}`} className="hidden h-6 w-6 flex-none rounded-full border border-ink/20 sm:block" style={{ background: `#${app.bg}` }} />
        <p className="hidden flex-none text-sm text-ink/60 sm:block">
          {app.p.length} {app.p.length === 1 ? "screenshot" : "screenshots"}{app.j ? " · connected" : ""}
        </p>
        <a data-other-app href={listingUrl(app)} target="_blank" rel="noopener" className="inline-flex min-h-11 flex-none items-center rounded-lg px-2 text-sm font-medium text-accent-light underline-offset-4 hover:underline">
          App Store<span className="sr-only">: {app.n}</span>
        </a>
      </div>
      {/* No gap for a connected set, so the picture reads as one. */}
      <div
        className={`tool-row mt-4 pb-2 ${app.j ? "gap-0.5!" : ""}`}
        tabIndex={0}
        role="group"
        aria-label={`Screenshots of ${app.n}`}
      >
        {app.p.map((path, i) => (
          <AppleImage
            key={path}
            src={appleImage(path, boxWidth, boxHeight)}
            alt={`${app.n}, screenshot ${i + 1}`}
            width={app.w}
            height={app.h}
            loading={eager && i < 5 ? "eager" : "lazy"}
            className={`w-auto max-w-none flex-none bg-ink/5 ${landscape ? "h-44 sm:h-56" : "h-72 sm:h-88"} ${app.j ? "rounded-md" : "rounded-xl"}`}
          />
        ))}
      </div>
    </li>
  );
}
