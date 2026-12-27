import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import { Button, type ButtonVariant } from "~/components/ui/Button";

export function Field({ label, hint, children }: { label: string; hint?: ReactNode; children: (id: string) => ReactNode }) {
  const id = useId();
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-ink/80">{label}</label>
        {hint ? <span className="text-xs text-ink/60 tabular-nums">{hint}</span> : null}
      </div>
      {children(id)}
    </div>
  );
}

export type Option<T extends string> = { id: T; label: string };

// One choice from a short list.
export function Choice<T extends string>({
  label,
  hideLabel = false,
  options,
  value,
  onChange,
}: {
  label: string;
  hideLabel?: boolean;
  options: readonly Option<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label}>
      {hideLabel ? null : <p className="mb-1.5 text-sm font-medium text-ink/80">{label}</p>}
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={value === option.id}
            onClick={() => onChange(option.id)}
            className={`min-h-10 rounded-xl border px-3.5 text-sm font-medium transition-colors ${
              value === option.id
                ? "border-accent/50 bg-accent/12 text-accent-light"
                : "border-ink/12 bg-ink/[0.03] text-ink/70 hover:border-ink/25 hover:text-ink"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="flex items-center gap-2.5 text-sm font-medium text-ink/80">
      <span className="tool-swatch tool-focus">
        <input type="color" value={value} onChange={(event) => onChange(event.target.value)} />
      </span>
      {label}
    </label>
  );
}

export function CheckField({ label, checked, onChange, note }: { label: string; checked: boolean; onChange: (checked: boolean) => void; note?: string }) {
  return (
    <label className="flex min-h-10 cursor-pointer items-start gap-2.5 py-2 text-sm text-ink/80">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-0.5 h-4 w-4 flex-none accent-accent"
      />
      <span>
        {label}
        {note ? <span className="block text-xs text-ink/60">{note}</span> : null}
      </span>
    </label>
  );
}

export function DropZone({
  label,
  note,
  multiple = false,
  compact = false,
  onFiles,
}: {
  label: string;
  note?: string;
  multiple?: boolean;
  compact?: boolean;
  onFiles: (files: File[]) => void;
}) {
  const [over, setOver] = useState(false);
  return (
    <label
      onDragOver={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setOver(false);
        const files = Array.from(event.dataTransfer.files);
        if (files.length) onFiles(multiple ? files : files.slice(0, 1));
      }}
      className={`tool-focus flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed text-center transition-colors ${
        compact ? "gap-1 px-4 py-4" : "gap-2 px-6 py-10"
      } ${over ? "border-accent bg-accent/8" : "border-ink/20 bg-ink/[0.02] hover:border-accent/60"}`}
    >
      <input
        type="file"
        accept="image/*"
        multiple={multiple}
        className="sr-only"
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          event.target.value = "";
          if (files.length) onFiles(files);
        }}
      />
      <span className={`font-display font-semibold text-ink ${compact ? "text-sm" : "text-lg"}`}>{label}</span>
      {note ? <span className="text-sm text-ink/60">{note}</span> : null}
    </label>
  );
}

// Copies text and says so. If the browser blocks the clipboard, it shows the
// text for a manual copy.
export function CopyButton({
  label,
  text,
  variant = "secondary",
}: {
  label: string;
  text: () => string;
  variant?: ButtonVariant;
}) {
  const [state, setState] = useState<"idle" | "done" | "blocked">("idle");
  const [value, setValue] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    const next = text();
    try {
      await navigator.clipboard.writeText(next);
      setState("done");
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setState("idle"), 2500);
    } catch {
      setValue(next);
      setState("blocked");
    }
  }

  return (
    <>
      <Button variant={variant} size="sm" onClick={copy}>
        <span aria-live="polite">{state === "done" ? "Copied" : label}</span>
      </Button>
      {state === "blocked" ? (
        <input
          readOnly
          aria-label={`${label}: select and copy this text`}
          className="tool-input"
          value={value}
          onFocus={(event) => event.target.select()}
        />
      ) : null}
    </>
  );
}

export function Message({ tone = "error", children }: { tone?: "error" | "info"; children: ReactNode }) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={`rounded-xl border px-4 py-3 text-sm ${
        tone === "error" ? "border-rose/40 bg-rose/8 text-ink" : "border-border bg-ink/[0.03] text-ink/75"
      }`}
    >
      {children}
    </p>
  );
}

export function StatusMark({ ok }: { ok: boolean | null }) {
  const [text, color] = ok === null ? ["–", "text-ink/60 bg-ink/8"] : ok ? ["✓", "text-mint bg-mint/12"] : ["!", "text-warm bg-warm/14"];
  return (
    <span aria-hidden="true" className={`inline-flex h-6 w-6 flex-none items-center justify-center rounded-full text-xs font-bold ${color}`}>
      {text}
    </span>
  );
}

// Runs one slow job at a time and keeps the message for the page.
export function useJob() {
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const running = useRef(false);
  const ticket = useRef(0);

  // `isCurrent` is false after a newer job started or the visitor left the page.
  // With `replace`, a new job takes the place of the one that runs.
  async function run(label: string, job: (progress: (label: string) => void, isCurrent: () => boolean) => Promise<void>, replace = false) {
    if (running.current && !replace) return;
    const id = ++ticket.current;
    const isCurrent = () => ticket.current === id;
    running.current = true;
    setBusy(label);
    setError(null);
    try {
      await job((text) => isCurrent() && setBusy(text), isCurrent);
    } catch (cause) {
      if (isCurrent()) setError(cause instanceof Error ? cause.message : "This did not work. Try again.");
    } finally {
      if (isCurrent()) {
        running.current = false;
        setBusy(null);
      }
    }
  }

  useEffect(
    () => () => {
      ticket.current += 1;
      running.current = false;
    },
    [],
  );

  return { busy, error, setError, run };
}
