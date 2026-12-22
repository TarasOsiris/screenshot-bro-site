import { SectionIntro } from "~/components/home/SectionIntro";
import type { HomeCopy } from "~/config/localization";

const demo = {
  src: "/demo-main.mp4",
  poster: "/demo-main-poster.webp",
  loading: "lazy",
  preload: "none",
} as const;

export function WorkflowSection({ copy }: { copy: HomeCopy }) {
  return (
    <section id="workflow" className="px-6 scroll-mt-24">
      <div className="max-w-6xl mx-auto grid items-center gap-10 lg:grid-cols-[2fr_3fr]">
        <div>
          <SectionIntro {...copy.sections.workflow} />
          <ol>
            {copy.workflowSteps.map((step) => (
              <li key={step.step} className="flex items-start gap-4 mt-6">
                <span className="text-accent-light bg-accent/10 text-sm font-semibold rounded-full size-9 shrink-0 grid place-items-center">
                  {step.step}
                </span>
                <div>
                  <h3 className="font-semibold text-ink text-lg tracking-tight">{step.title}</h3>
                  <p className="text-sm text-ink/70 leading-relaxed mt-1">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="editor-preview">
          <video
            {...demo}
            controls
            muted
            playsInline
            width={1660}
            height={1080}
            aria-label={copy.hero.videoLabel}
            className="block w-full h-auto aspect-[1660/1080] rounded-xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
