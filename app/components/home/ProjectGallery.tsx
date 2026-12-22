import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { HomeCopy } from "~/config/localization";

const projects = [
  {
    id: "captions-bro", name: "Captions Bro",
    shots: [[1, "Captions that get every word right"], [2, "Read your script while you film"], [3, "Every layer on one timeline"], [4, "Export without watermark"]],
  },
  {
    id: "checklist-routines", name: "Checklist Routines",
    shots: [[1, "Every routine, one tap away"], [2, "Tick it off, step by step"], [3, "Tasks and notes, kept together"], [4, "Reminders that fit your week"]],
  },
  {
    id: "menagerie", name: "Menagerie",
    shots: [[1, "All your pets in one place"], [2, "Log meals and walks"], [4, "Track weight over time"], [6, "Save favorite moments"]],
  },
  {
    id: "tennis-tracker", name: "Tennis Tracker",
    shots: [[1, "Your tennis training diary"], [5, "Your month on court at a glance"], [6, "Know every opponent and their rating"], [7, "Looks great in dark mode"]],
  },
  {
    id: "table-tennis-tracker", name: "Table Tennis Tracker",
    shots: [[1, "Track your table tennis training sessions"], [5, "Monthly overview of training sessions"], [6, "Track your opponents"], [7, "Enjoy the dark theme"]],
  },
] as const;

type Project = typeof projects[number];

const [captions, routines, pets, tennis, tableTennis] = projects;
const covers = [
  [pets, 4], [tennis, 5], [captions, 1], [pets, 1],
  [routines, 1], [tableTennis, 1], [pets, 6],
] as const;

function shotUrl(project: Project, number: number) {
  return `/showcase/${project.id}-${number}.webp`;
}

export function ProjectGallery({ copy }: { copy: HomeCopy }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);

  return (
    <>
      <div className="project-fan" dir="ltr" role="group" aria-label={copy.sections.appShowcase.eyebrow}>
        {covers.map(([project, number], index) => (
          <button
            key={shotUrl(project, number)}
            type="button"
            aria-haspopup="dialog"
            aria-label={project.name}
            tabIndex={Math.abs(index - 3) === 3 ? -1 : undefined}
            style={{ "--position": index - 3 } as CSSProperties}
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              setSelected(project);
            }}
          >
            <img
              src={shotUrl(project, number)}
              width="553"
              height="1200"
              decoding="async"
              alt=""
              loading={Math.abs(index - 3) >= 2 ? "lazy" : "eager"}
              fetchPriority={project === pets && number === 1 ? "high" : "auto"}
            />
            <span aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M2 6V2h4m4 0h4v4m0 4v4h-4m-4 0H2v-4" />
              </svg>
              {project.name}
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="project-dialog"
        onClose={(event) => {
          if (!event.currentTarget.open) setSelected(null);
        }}
        aria-labelledby="project-name"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="p-3 sm:p-6">
          <div className="flex items-center justify-between gap-3 mb-3 sm:mb-5">
            <h2 id="project-name" className="font-semibold text-xl sm:text-2xl tracking-tight" aria-live="polite">
              {selected?.name}
            </h2>
            <form method="dialog">
              <button className="size-11 rounded-full bg-ink/5 hover:bg-ink/10 text-2xl" aria-label={copy.hero.close}>×</button>
            </form>
          </div>
          <div className="project-set" lang="en" dir="ltr">
            {selected?.shots.map(([number, caption]) => (
              <img
                key={shotUrl(selected, number)}
                src={shotUrl(selected, number)}
                alt={caption}
                width="553"
                height="1200"
              />
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-1 sm:gap-2 mt-3">
            {projects.map((project) => (
              <button
                type="button"
                key={project.id}
                aria-pressed={selected === project}
                onClick={() => setSelected(project)}
                className="rounded-xl p-1 border-2 border-transparent aria-pressed:border-accent-light hover:bg-ink/10"
              >
                <img src={`/more-apps/${project.id}.webp`} alt={project.name} loading="lazy" width="34" height="34" className="rounded-lg" />
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
