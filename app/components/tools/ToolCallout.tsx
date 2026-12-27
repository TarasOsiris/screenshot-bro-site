import type { ReactNode } from "react";
import { Link } from "react-router";

import { getTool } from "~/config/tools";

// Points a blog post to the free tool that does the job of the article.
export function ToolCallout({ tool: slug, children }: { tool: string; children: ReactNode }) {
  const tool = getTool(slug);
  return (
    <aside className="my-7 rounded-2xl border border-accent/30 bg-accent/6 px-5 py-4">
      <p className="mb-0! text-ink/75">
        <strong className="text-ink">Free tool.</strong> {children}{" "}
        <Link to={tool.path} className="font-semibold">Open the {tool.name.toLowerCase()}</Link>
      </p>
    </aside>
  );
}
