export function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-intro text-center mb-16">
      <p className="text-xs uppercase tracking-[0.25em] text-accent-light font-mono mb-3">
        {eyebrow}
      </p>
      <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight text-balance">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl mx-auto mt-5 text-base text-ink/55 leading-relaxed text-pretty">
          {description}
        </p>
      ) : null}
    </div>
  );
}
