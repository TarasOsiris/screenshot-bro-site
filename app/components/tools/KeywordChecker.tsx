import { useMemo, useState } from "react";

import { CopyButton, Field, Message, StatusMark } from "~/components/tools/ui";
import { Button } from "~/components/ui/Button";
import { KEYWORD_LIMIT, checkKeywords } from "~/lib/tools/keywords";
import { asText, shareUrl } from "~/lib/tools/share-state";
import { useSharedState } from "~/lib/tools/use-shared-state";

const SAMPLE = {
  name: "Sprout: Habit Tracker",
  subtitle: "Daily routine planner",
  category: "Productivity",
  keywords: "habits, routine, goal, goals, streak, the, morning, app, reminder, productivity, checklist, self care",
};

const ADVICE: Record<string, string> = {
  spaces: "Write only a comma between two keywords. Each space uses one character.",
  duplicate: "A second copy gives nothing.",
  listed: "Apple already uses the name and the subtitle for search.",
  category: "Apple already uses the category for search.",
  plural: "Use only one form of the word.",
  filler: "Words such as “the” and “for” use space and give no result.",
  generic: "Apple asks you not to use these words.",
  special: "Apple gives no extra weight to characters such as # and @. The clean version removes them.",
  short: "App Store Connect asks for keywords with more than two characters. The clean version keeps them, so decide if you need them.",
  phrase: "Apple can combine single words. If you separate the words, they can match more searches. The clean version separates them.",
};

export function KeywordChecker() {
  const [values, setValues] = useState(SAMPLE);
  const patch = (value: Partial<typeof SAMPLE>) => setValues((current) => ({ ...current, ...value }));
  const result = useMemo(() => checkKeywords(values.keywords, values), [values]);
  const cleanLength = [...result.cleaned].length;
  const over = result.characters > KEYWORD_LIMIT;
  const multibyte = result.bytes > KEYWORD_LIMIT && !over;

  useSharedState((state) =>
    setValues({
      name: asText(state.name, "", 60),
      subtitle: asText(state.subtitle, "", 60),
      category: asText(state.category, "", 40),
      keywords: asText(state.keywords, "", 600),
    }),
  );

  return (
    <div className="soft-panel grid gap-8 rounded-3xl p-5 sm:p-7 lg:grid-cols-2">
      <div className="space-y-5">
        <Field label="Keyword field" hint={<span className={over ? "font-semibold text-rose" : ""}>{result.characters}/{KEYWORD_LIMIT} characters</span>}>
          {(id) => (
            <textarea
              id={id}
              rows={5}
              maxLength={600}
              spellCheck={false}
              dir="auto"
              className="tool-input"
              value={values.keywords}
              onChange={(event) => patch({ keywords: event.target.value })}
            />
          )}
        </Field>
        <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-ink/10">
          <span className={`block h-full rounded-full ${over ? "bg-rose" : "bg-accent"}`} style={{ width: `${Math.min(100, result.characters)}%` }} />
        </div>
        {over ? <Message>The field is too long. App Store Connect does not accept more than {KEYWORD_LIMIT} characters.</Message> : null}
        {multibyte ? (
          <Message tone="info">
            The field has {result.characters} characters and {result.bytes} bytes. One Apple page gives the limit as 100 characters, and the App
            Store Connect help gives it as 100 bytes. If App Store Connect refuses the text, make it shorter.
          </Message>
        ) : null}
        <Field label="App name">
          {(id) => <input id={id} maxLength={60} dir="auto" className="tool-input" value={values.name} onChange={(event) => patch({ name: event.target.value })} />}
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Subtitle">
            {(id) => <input id={id} maxLength={60} dir="auto" className="tool-input" value={values.subtitle} onChange={(event) => patch({ subtitle: event.target.value })} />}
          </Field>
          <Field label="Category">
            {(id) => <input id={id} maxLength={40} className="tool-input" value={values.category} onChange={(event) => patch({ category: event.target.value })} />}
          </Field>
        </div>
        <div className="flex flex-wrap gap-2">
          <CopyButton label="Copy link" text={() => shareUrl(values)} />
          <Button variant="ghost" size="sm" onClick={() => setValues({ name: "", subtitle: "", category: "", keywords: "" })}>Empty all fields</Button>
        </div>
      </div>

      <div className="space-y-6" aria-live="polite">
        <section>
          <h2 className="font-display text-lg font-semibold text-ink">Result</h2>
          {!result.terms.length ? (
            <p className="mt-3 text-sm text-ink/65">Type your keywords with a comma between them.</p>
          ) : result.issues.length ? (
            <ul className="mt-4 space-y-4">
              {result.issues.map((issue) => (
                <li key={issue.id} className="flex gap-3">
                  <StatusMark ok={false} />
                  <div className="min-w-0">
                    <p className="font-medium text-ink">
                      {issue.title}
                      {issue.saves ? <span className="ms-2 text-sm font-normal text-ink/60">uses {issue.saves} {issue.saves === 1 ? "character" : "characters"}</span> : null}
                    </p>
                    <p className="break-words text-sm text-ink/80">{issue.words.join(", ")}</p>
                    <p className="text-sm text-ink/60">{ADVICE[issue.id]}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 flex items-center gap-3 text-sm text-ink/75"><StatusMark ok /> No problems found in {result.terms.length} keywords.</p>
          )}
        </section>
        {result.cleaned ? (
          <section className="rounded-2xl bg-ink/[0.03] p-5">
            <h2 className="font-display text-lg font-semibold text-ink">Clean version</h2>
            <p dir="auto" className="mt-2 break-all font-mono text-sm leading-relaxed text-ink/85">{result.cleaned}</p>
            <p className="mt-2 text-sm text-ink/65">
              {cleanLength} characters.{" "}
              {cleanLength <= KEYWORD_LIMIT ? `You have ${KEYWORD_LIMIT - cleanLength} characters for new keywords.` : `Remove ${cleanLength - KEYWORD_LIMIT} characters.`}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <CopyButton variant="primary" label="Copy the clean version" text={() => result.cleaned} />
              {result.cleaned !== values.keywords ? <Button variant="secondary" size="sm" onClick={() => patch({ keywords: result.cleaned })}>Use it in the field</Button> : null}
            </div>
          </section>
        ) : null}
        {result.phrases.length ? (
          <details className="rounded-2xl border border-border">
            <summary className="cursor-pointer px-5 py-4 font-medium text-ink">{result.phrases.length} two-word searches from these words</summary>
            <p dir="auto" className="px-5 pb-5 text-sm leading-relaxed text-ink/70">{result.phrases.join(" · ")}</p>
          </details>
        ) : null}
      </div>
    </div>
  );
}
