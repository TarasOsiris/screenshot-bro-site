import { useState } from "react";
import { Link } from "react-router";

import type { Route } from "./+types/app-store-screenshot-statistics";
import { BarList, ColumnChart, StatTile } from "~/components/tools/Charts";
import { ToolPage, toolMeta } from "~/components/tools/ToolPage";
import { ButtonLink } from "~/components/ui/Button";
import { SITE_URL } from "~/config/site";
import { getTool } from "~/config/tools";
import { COLOR_NAMES, COLOR_SWATCHES, galleryPath, longDate, type CategorySummary } from "~/lib/store-gallery";
import { loadSummaries } from "~/lib/store-gallery.server";

const SLUG = "app-store-screenshot-statistics";
const CSV = "/data/app-store-screenshot-statistics.csv";

export const meta: Route.MetaFunction = ({ matches }) => toolMeta(matches, SLUG);

export const loader = () => loadSummaries();

// The chart titles below are sentences about the data of December 2026. Read them
// again after each new measurement.
const percent = (value: number) => (value > 0 && value < 0.5 ? "<1%" : `${Math.round(value)}%`);
const byValue = (key: "dark" | "connected" | "ipad", categories: readonly CategorySummary[]) =>
  [...categories].sort((a, b) => b[key] - a[key]).map((item) => ({ key: item.slug, label: item.name, name: item.name, value: item[key] }));

type Column = { key: "name" | "median" | "all10" | "dark" | "connected" | "ipad" | "oneLanguage"; label: string };
const COLUMNS: Column[] = [
  { key: "name", label: "Category" },
  { key: "median", label: "Median screenshots" },
  { key: "all10", label: "Use all 10" },
  { key: "dark", label: "Dark first screenshot" },
  { key: "connected", label: "Connected (minimum)" },
  { key: "ipad", label: "iPad screenshots" },
  { key: "oneLanguage", label: "One app language" },
];

function CategoryTable({ categories }: { categories: readonly CategorySummary[] }) {
  const [sort, setSort] = useState<{ key: Column["key"]; down: boolean }>({ key: "name", down: false });
  const rows = [...categories].sort((a, b) => {
    const order = sort.key === "name" ? a.name.localeCompare(b.name) : a[sort.key] - b[sort.key];
    return sort.down ? -order : order;
  });
  return (
    <div className="soft-panel overflow-x-auto rounded-3xl" tabIndex={0} role="region" aria-label="All categories">
      <table className="tool-table min-w-[52rem]">
        <thead>
          <tr>
            {COLUMNS.map((column) => (
              <th key={column.key} scope="col" aria-sort={sort.key === column.key ? (sort.down ? "descending" : "ascending") : undefined}>
                <button
                  type="button"
                  className="tool-focus -my-2 min-h-11 rounded-md text-start font-semibold hover:text-ink"
                  onClick={() => setSort({ key: column.key, down: sort.key === column.key ? !sort.down : column.key !== "name" })}
                >
                  {column.label}
                  <span aria-hidden="true" className="ms-1">{sort.key === column.key ? (sort.down ? "↓" : "↑") : ""}</span>
                </button>
              </th>
            ))}
            <th scope="col">Most common color</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.slug}>
              <th scope="row">
                <Link to={galleryPath(row.slug)} className="text-[0.9375rem] text-accent-light underline-offset-4 hover:underline">{row.name}</Link>
              </th>
              <td className="tabular-nums">{row.median}</td>
              <td className="tabular-nums">{percent(row.all10)}</td>
              <td className="tabular-nums">{percent(row.dark)}</td>
              <td className="tabular-nums">{percent(row.connected)}</td>
              <td className="tabular-nums">{percent(row.ipad)}</td>
              <td className="tabular-nums">{percent(row.oneLanguage)}</td>
              <td>
                <span className="flex items-center gap-2">
                  <Swatch color={COLOR_SWATCHES[row.topColor]} />
                  {row.topColor} ({percent(row.colors[row.topColor])})
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const Swatch = ({ color }: { color: string }) => (
  <span aria-hidden="true" className="inline-block h-3.5 w-3.5 flex-none rounded border border-ink/30" style={{ background: color }} />
);

function Figure({ title, text, children, wide = false }: { title: string; text: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <figure className={`soft-panel rounded-3xl p-6 sm:p-7 ${wide ? "lg:col-span-2" : ""}`}>
      <figcaption>
        <h2 className="font-display text-xl font-bold tracking-tight text-ink">{title}</h2>
        <p className="mt-1.5 mb-6 text-[0.9375rem] leading-relaxed text-ink/65">{text}</p>
      </figcaption>
      {children}
    </figure>
  );
}

export default function StatisticsPage({ loaderData }: Route.ComponentProps) {
  const { all, categories, ranks, date } = loaderData;
  const tool = getTool(SLUG);
  const extreme = (key: "dark" | "connected") => byValue(key, categories);
  const dark = extreme("dark");
  const connected = extreme("connected");
  const inRange = all.counts.slice(4, 8).reduce((sum, count) => sum + count, 0) / all.apps;
  const sorted = [...COLOR_NAMES].sort((a, b) => all.colors[b] - all.colors[a]);
  const [first, second, third] = sorted;

  return (
    <ToolPage
      slug={SLUG}
      title="App Store screenshot statistics"
      lead={`We measured the screenshots of ${all.apps.toLocaleString("en-US")} top free apps in ${categories.length} App Store categories.`}
      privacy={`US App Store, iPhone screenshots, ${longDate(date)}. Free to use with a link to this page.`}
      extraJsonLd={{
        "@context": "https://schema.org",
        "@type": "Dataset",
        name: tool.title,
        description: tool.description,
        url: `${SITE_URL}${tool.path}`,
        dateModified: date,
        temporalCoverage: date,
        spatialCoverage: "United States",
        license: "https://creativecommons.org/licenses/by/4.0/",
        isAccessibleForFree: true,
        creator: { "@id": `${SITE_URL}/#organization` },
        distribution: { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${SITE_URL}${CSV}` },
      }}
      related={["app-store-screenshot-gallery", "app-store-screenshot-report", "app-store-screenshot-generator", "app-store-screenshot-size-checker"]}
      cta="Use the numbers for your own set. Design it in the free app."
      tool={
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatTile value={String(all.median)} label="screenshots in the median app" />
            <StatTile value={percent(all.all10)} label="of the apps use all 10 places" />
            <StatTile value={percent(all.colors[first] + all.colors[second] + all.colors[third])} label={`start with a ${first}, ${second} or ${third} background`} />
            <StatTile value={percent(all.connected)} label="connect two screenshots into one picture (minimum value)" />
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <Figure
              wide
              title={`Most apps show 5 to 8 screenshots`}
              text={`${percent(inRange * 100)} of the apps are in this range. The median is ${all.median}, the same in the top 10 of the charts as in the lower half.`}
            >
              <ColumnChart
                axis="Number of iPhone screenshots"
                format={(value) => percent((value / all.apps) * 100)}
                bars={all.counts.map((count, i) => ({ key: String(i + 1), label: String(i + 1), name: `${i + 1} screenshots, ${count} apps`, value: count }))}
              />
            </Figure>
            <Figure
              title="Three colors lead"
              text="The background color of the first screenshot. The color comes from the top and the sides of the picture."
            >
              <BarList
                format={percent}
                bars={sorted.map((color) => ({
                  key: color,
                  name: color,
                  label: <span className="flex items-center gap-2"><Swatch color={COLOR_SWATCHES[color]} />{color[0].toUpperCase() + color.slice(1)}</span>,
                  value: all.colors[color],
                }))}
              />
            </Figure>
            <Figure
              title="Higher ranks, more languages"
              text="Part of the apps that support only one language, by chart rank. This is a relation, and it does not prove that languages cause a better rank."
            >
              <BarList
                format={percent}
                bars={ranks.map(({ label, summary }) => ({ key: label, label, name: label, value: summary.oneLanguage }))}
              />
            </Figure>
            <Figure
              title={`${dark[0].name} is dark, ${dark.at(-1)!.name} is light`}
              text="Part of the apps with a dark first screenshot, by category."
            >
              <BarList format={percent} bars={dark} />
            </Figure>
            <Figure
              title={`${connected[0].name} apps connect their screenshots most`}
              text="Part of the apps where one picture continues from one screenshot to the next. These are minimum values."
            >
              <BarList format={percent} bars={connected} />
            </Figure>
          </div>
          <div className="pt-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">All categories in one table</h2>
            <p className="mt-1.5 mb-5 text-ink/60">Select a column name to sort. Select a category to see its screenshots.</p>
            <CategoryTable categories={categories} />
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <ButtonLink variant="secondary" size="sm" href={CSV} download>Download the data (CSV)</ButtonLink>
              <p className="text-sm text-ink/60">
                License: <a className="underline underline-offset-4 hover:text-ink" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Please link to this page.
              </p>
            </div>
          </div>
        </div>
      }
    >
      <h2>How the data was measured</h2>
      <p>
        On {longDate(date)} a script read the top free chart of each category in the US App Store, up to 100 apps for each category.
        For each app it read the public listing data from Apple and loaded all iPhone screenshots.
      </p>
      <ul>
        <li><strong>Number of screenshots.</strong> The number of iPhone screenshots in the listing. App preview videos are not included.</li>
        <li><strong>Background color.</strong> The most common color at the top and at the sides of the first screenshot, put into one of 11 color names.</li>
        <li><strong>Dark.</strong> The background color has less than half of the full brightness.</li>
        <li>
          <strong>Connected.</strong> The right edge of one screenshot continues in the left edge of the next one. The test ignores
          plain backgrounds and does not find each case, so the real number is probably higher. We examined a sample of the results by eye.
        </li>
        <li><strong>One language.</strong> The app supports only one language. This is the language list of the app, not of the listing.</li>
      </ul>
      <h2>What the data cannot tell you</h2>
      <p>
        The data shows what successful apps do. It does not show that a color or a number of screenshots makes an app successful.
        Apple's public data gives one iPhone set for each app. If an app has different sets for different iPhone sizes, the numbers are
        for one of them. For this reason the page does not compare screenshot sizes.
      </p>
      <p>
        To test a change on your own app, read <Link to="/blog/ab-test-app-store-screenshots">how to A/B test App Store screenshots</Link>.
        {" "}There is no fixed date for the next measurement. The date of the current data is at the top of this page.
      </p>
    </ToolPage>
  );
}
