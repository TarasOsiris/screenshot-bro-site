import { summarize, type CategorySummary, type GalleryCategory } from "~/lib/store-gallery";

const FILES = import.meta.glob<GalleryCategory>("../data/store-screenshots/*.json", { import: "default" });

export const CATEGORY_SLUGS = Object.keys(FILES).map((path) => path.replace(/^.*\/|\.json$/g, ""));

export async function loadCategory(slug: string): Promise<GalleryCategory | null> {
  const load = CATEGORY_SLUGS.includes(slug) ? FILES[`../data/store-screenshots/${slug}.json`] : null;
  return load ? load() : null;
}

export const loadCategories = () => Promise.all(CATEGORY_SLUGS.map((slug) => FILES[`../data/store-screenshots/${slug}.json`]()));

export type Summaries = {
  date: string;
  all: CategorySummary;
  categories: CategorySummary[];
  ranks: { label: string; summary: CategorySummary }[];
};

let summaries: Promise<Summaries> | undefined;
export function loadSummaries(): Promise<Summaries> {
  return (summaries ??= loadCategories().then((categories) => {
    const apps = categories.flatMap((category) => category.apps);
    return {
      date: categories[0].date,
      all: summarize("all", "All categories", apps),
      categories: categories.map((category) => summarize(category.slug, category.name, category.apps)),
      ranks: [[1, 10], [11, 50], [51, 100]].map(([from, to]) => ({
        label: `Rank ${from}–${to}`,
        summary: summarize(`rank-${from}`, `Rank ${from}–${to}`, apps.filter((app) => app.k >= from && app.k <= to)),
      })),
    };
  }));
}
