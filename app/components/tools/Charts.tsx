import type { ReactNode } from "react";

export type Bar = { key: string; label: ReactNode; name: string; value: number };

// Horizontal bars in one hue, sorted by the caller, each with its value. The
// value is text, so the chart does not depend on hover or on color.
export function BarList({ bars, format }: { bars: readonly Bar[]; format: (value: number) => string }) {
  const top = Math.max(...bars.map((bar) => bar.value));
  return (
    <ul className="space-y-1">
      {bars.map((bar) => (
        <li
          key={bar.key}
          title={`${bar.name}: ${format(bar.value)}`}
          className="group grid grid-cols-[8.5rem_minmax(0,1fr)] items-center gap-3 rounded-lg px-1 py-1 text-sm hover:bg-ink/[0.04] sm:grid-cols-[11rem_minmax(0,1fr)]"
        >
          <span className="truncate text-ink/75">{bar.label}</span>
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="block h-4 min-w-0.5 rounded-e bg-accent transition-opacity group-hover:opacity-80"
              style={{ width: `calc((100% - 3.75rem) * ${bar.value / top})` }}
            />
            <span className="text-ink/80 tabular-nums">{format(bar.value)}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ColumnChart({ bars, format, axis }: { bars: readonly Bar[]; format: (value: number) => string; axis: string }) {
  const top = Math.max(...bars.map((bar) => bar.value));
  return (
    <div>
      <ul className="flex h-56 items-end gap-1.5 border-b border-ink/20 sm:gap-3">
        {bars.map((bar) => (
          <li key={bar.key} title={`${bar.name}: ${format(bar.value)}`} className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end text-center">
            <span className="mb-1 text-xs text-ink/75 tabular-nums max-[359px]:text-[0.625rem]">{format(bar.value)}</span>
            <span
              aria-hidden="true"
              className="mx-auto block w-full max-w-12 rounded-t bg-accent transition-opacity group-hover:opacity-80"
              style={{ height: `${(bar.value / top) * 82}%`, minHeight: 2 }}
            />
            <span className="sr-only">{bar.name}</span>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="mt-2 flex gap-1.5 text-sm text-ink/70 sm:gap-3">
        {bars.map((bar) => <span key={bar.key} className="min-w-0 flex-1 text-center tabular-nums">{bar.label}</span>)}
      </div>
      <p className="mt-1 text-center text-xs text-ink/60">{axis}</p>
    </div>
  );
}

export function StatTile({ value, label }: { value: string; label: string }) {
  return (
    <div className="soft-panel rounded-2xl p-5">
      <p className="font-display text-3xl font-bold tracking-tight text-ink">{value}</p>
      <p className="mt-1 text-sm leading-snug text-ink/65">{label}</p>
    </div>
  );
}
