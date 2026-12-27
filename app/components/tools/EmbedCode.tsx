import { CopyButton } from "~/components/tools/ui";

export function EmbedCode({ code }: { code: string }) {
  return (
    <div className="not-prose mt-4">
      <pre className="overflow-x-auto rounded-xl border border-border bg-[var(--code-bg)] p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap break-all text-ink/85">{code}</pre>
      <div className="mt-3"><CopyButton label="Copy the code" text={() => code} /></div>
    </div>
  );
}
