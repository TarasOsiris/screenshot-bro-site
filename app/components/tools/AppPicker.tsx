import { useState, type FormEvent } from "react";

import { AppleImage } from "~/components/tools/AppleImage";
import { Field, Message } from "~/components/tools/ui";
import { Button } from "~/components/ui/Button";
import { COUNTRIES, asCountry, lookupApp, parseAppId, parseCountry, searchApps, type CountryId, type StoreApp } from "~/lib/tools/app-store-api";
import { appleImage } from "~/lib/store-gallery";

// Finds one live app by name, link or ID.
export function AppPicker({
  country,
  onCountry,
  onPick,
  disabled = false,
  label = "App name, App Store link or ID",
  button = "Find the app",
}: {
  country: CountryId;
  onCountry: (country: CountryId) => void;
  onPick: (app: StoreApp, country: CountryId) => void;
  // The page still works on the last app.
  disabled?: boolean;
  label?: string;
  button?: string;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<StoreApp[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const text = query.trim();
    if (!text || busy || disabled) return;
    setBusy(true);
    setError(null);
    setResults([]);
    try {
      const id = parseAppId(text);
      if (id) {
        const store = parseCountry(text) ?? country;
        onCountry(store);
        onPick(await lookupApp(id, store), store);
      } else if (/play\.google\.com/.test(text)) {
        setError("This is a Google Play link. Google gives no public data for apps, so use the App Store link or the app name.");
      } else {
        const found = await searchApps(text, country);
        setResults(found);
        if (!found.length) setError(`The App Store has no app with the name “${text}” in this country.`);
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The App Store did not answer. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_12rem_auto] sm:items-end">
        <Field label={label}>
          {(id) => (
            <input
              id={id}
              type="text"
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="search"
              className="tool-input"
              placeholder="https://apps.apple.com/app/id…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          )}
        </Field>
        <Field label="Store">
          {(id) => (
            <select id={id} className="tool-input" value={country} disabled={busy || disabled} onChange={(event) => {
                // The results are from the other store.
                setResults([]);
                onCountry(asCountry(event.target.value));
              }}>
              {COUNTRIES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          )}
        </Field>
        <Button type="submit" size="sm" className="min-h-11" disabled={busy || disabled || !query.trim()}>{busy ? "Searches…" : button}</Button>
      </form>
      {error ? <div className="mt-4"><Message>{error}</Message></div> : null}
      {results.length ? (
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" aria-label="Search results">
          {results.map((app) => (
            <li key={app.id}>
              <button
                type="button"
                onClick={() => {
                  setResults([]);
                  onPick(app, country);
                }}
                className="flex w-full items-center gap-3 rounded-2xl border border-border p-3 text-start transition-colors hover:border-accent/50 hover:bg-accent/5"
              >
                <AppleImage src={appleImage(app.icon, 96, 96)} alt="" width={44} height={44} className="h-11 w-11 flex-none rounded-xl" />
                <span className="min-w-0">
                  <span className="block truncate font-medium text-ink">{app.name}</span>
                  <span className="block truncate text-sm text-ink/60">{app.seller}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
