import { HomeActions } from "~/components/home/HeroSection";
import type { HomeCopy } from "~/config/localization";

export function DownloadSection({ copy, href }: { copy: HomeCopy; href?: string }) {
  return (
    <section id="download" className="text-center px-6 scroll-mt-24">
      <img
        src="/web-app-manifest-192x192.png"
        alt=""
        width="80"
        height="80"
        loading="lazy"
        className="mx-auto mb-7 rounded-[22%] shadow-lg"
      />
      <h2 className="font-bold text-4xl sm:text-6xl leading-tight tracking-tight text-balance">
        {copy.download.title}
      </h2>
      <p className="text-lg my-7 max-w-xl mx-auto text-balance">{copy.download.description}</p>
      <HomeActions copy={copy} href={href} />
      <p className="mt-6 text-sm text-white/90 text-balance">{copy.ui.availabilityNote}</p>
    </section>
  );
}
