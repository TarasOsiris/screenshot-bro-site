import { useState } from "react";

// The free plan of each generator in the best-free-app-store-screenshot-generators
// post. Every value comes from the page in `source`. If you change a row, read
// that page again and update CHECKED in the post.
export type FreeGenerator = {
  name: string;
  href: string;
  own?: boolean;
  account: string;
  watermark: string;
  limit: string;
  play: string;
  languages: string;
  source: string;
  tags: readonly FilterId[];
};

const FILTERS = [
  { id: "no-account", label: "No account" },
  { id: "no-watermark", label: "States “no watermark”" },
  { id: "play", label: "Google Play sizes" },
  { id: "languages", label: "Several languages" },
  { id: "duo", label: "iPhone Duo sizes" },
] as const;
type FilterId = (typeof FILTERS)[number]["id"];

export function FreeGeneratorTable({ rows }: { rows: readonly FreeGenerator[] }) {
  const [active, setActive] = useState<readonly FilterId[]>([]);
  const matches = (row: FreeGenerator) => active.every((id) => row.tags.includes(id));
  const count = rows.filter(matches).length;

  return (
    <div className="my-6">
      <div role="group" aria-label="Show only tools with" className="flex flex-wrap gap-2">
        {FILTERS.map(({ id, label }) => {
          const on = active.includes(id);
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(on ? active.filter((item) => item !== id) : [...active, id])}
              className={`min-h-10 cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                on ? "border-accent bg-accent/10 text-ink" : "border-border text-ink/70 hover:border-ink/30 hover:text-ink"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
      <p className="mt-3 mb-2! text-sm text-ink/65" aria-live="polite">
        {count ? `Shows ${count} of ${rows.length} tools.` : "No tool in this list has all of these. Remove one filter."}
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Tool</th>
            <th scope="col">Account</th>
            <th scope="col">Watermark</th>
            <th scope="col">Limit of the free version</th>
            <th scope="col">Google Play</th>
            <th scope="col">Languages</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} hidden={!matches(row)}>
              <td>
                <a href={row.href}>{row.name}</a>
                {row.own ? <span className="mt-1 block text-xs font-medium text-accent-light">Our product</span> : null}
                <a href={row.source} className="mt-1 block text-xs">Source</a>
              </td>
              <td>{row.account}</td>
              <td>{row.watermark}</td>
              <td>{row.limit}</td>
              <td>{row.play}</td>
              <td>{row.languages}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
