import { SectionIntro } from "~/components/home/SectionIntro";
import { ToolPicture } from "~/components/tools/ToolPicture";
import { buttonClass } from "~/components/ui/Button";
import type { HomeCopy } from "~/config/localization";
import { TOOLS } from "~/config/tools";

export function ToolsSection({ copy }: { copy: HomeCopy }) {
  return (
    <section id="tools" className="py-24 px-6 border-t border-border-subtle scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <SectionIntro eyebrow={copy.ui.tools} title={copy.ui.toolsTitle} description={copy.ui.toolsIntro} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) =>
            tool.copy ? (
              <li key={tool.slug}>
                <a href={tool.path} className="feature-card flex h-full flex-col rounded-2xl p-3">
                  <ToolPicture tool={tool} />
                  <h3 className="mt-4 px-3 font-display text-lg font-semibold text-ink">{copy.ui[tool.copy.name]}</h3>
                  <p className="mt-1 px-3 pb-3 text-sm leading-relaxed text-ink/60">{copy.ui[tool.copy.note]}</p>
                </a>
              </li>
            ) : null,
          )}
        </ul>
        <div className="mt-10 text-center">
          <a href="/tools" className={buttonClass("secondary", "sm", "font-medium")}>
            {copy.ui.toolsAll}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
