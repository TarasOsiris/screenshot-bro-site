import { ArrowUpRightIcon, DownloadIcon } from "~/components/home/small-icons";
import { ProjectGallery } from "~/components/home/ProjectGallery";
import { downloadPageUrl, type HomeCopy } from "~/config/localization";
import { WEB_DEMO_URL } from "~/config/site";

export function HomeActions({ copy, href }: { copy: HomeCopy; href?: string }) {
  return (
    <div className="home-actions">
      <a href={href ?? downloadPageUrl(copy.locale.code)}>
        <DownloadIcon className="size-5" />
        {copy.hero.download}
      </a>
      <a href={WEB_DEMO_URL} target="_blank" rel="noopener">
        {copy.ui.tryWebDemo}
        <ArrowUpRightIcon />
      </a>
    </div>
  );
}

export function HeroSection({ copy, href }: { copy: HomeCopy; href?: string }) {
  const { hero } = copy;
  return (
    <section id="hero" className="store-hero">
      <div className="px-5">
        <h1>
          {hero.titleLead}{" "}
          <span className="selection-title">
            {hero.titleAccent}
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <svg viewBox="0 0 33 38" aria-hidden="true">
              <path d="M2 2L31 21L18 23L12 35Z" fill="currentColor" stroke="white" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </span>
        </h1>
        <p>{hero.descriptionLead} {hero.descriptionStrong} {hero.descriptionTail}</p>
        <HomeActions copy={copy} href={href} />
        <ul>
          {[hero.localProjects, hero.optionalSync, hero.noAccount, hero.noWatermark].map((benefit) => (
            <li key={benefit}>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2.5 8.5 6 12l7.5-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {benefit}
            </li>
          ))}
        </ul>
      </div>
      <ProjectGallery copy={copy} />
    </section>
  );
}
