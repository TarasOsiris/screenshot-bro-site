import { COLOR_NAMES } from "~/lib/store-gallery";
import { loadSummaries } from "~/lib/store-gallery.server";

const round = (value: number) => Math.round(value * 10) / 10;

// The statistics page as CSV, for people who want to use the numbers.
export async function loader() {
  const { all, categories, ranks, date } = await loadSummaries();
  const header = [
    "group", "apps", "median_screenshots", "mean_screenshots",
    ...Array.from({ length: 10 }, (_, i) => `apps_with_${i + 1}`),
    "percent_all_10", "percent_dark_first", "percent_connected_minimum", "percent_landscape", "percent_with_ipad", "percent_one_language",
    ...COLOR_NAMES.map((color) => `percent_first_${color}`),
    "measured",
  ];
  const rows = [all, ...categories, ...ranks.map((rank) => rank.summary)].map((item) => [
    `"${item.name}"`, item.apps, item.median, round(item.mean), ...item.counts,
    ...[item.all10, item.dark, item.connected, item.landscape, item.ipad, item.oneLanguage].map(round),
    ...COLOR_NAMES.map((color) => round(item.colors[color])),
    date,
  ]);
  return new Response([header, ...rows].map((row) => row.join(",")).join("\n") + "\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="app-store-screenshot-statistics.csv"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
