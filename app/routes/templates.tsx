import { useEffect, useState } from "react";

import type { Route } from "./+types/templates";
import { ContentLayout } from "~/components/ContentLayout";
import { DownloadIcon } from "~/components/home/small-icons";
import { TemplateStoreSwitch } from "~/components/home/TemplatesSection";
import { ButtonLink } from "~/components/ui/Button";
import { buildBreadcrumbJsonLd, mergeMeta, socialImageMeta } from "~/config/meta";
import { SITE_NAME, SITE_URL } from "~/config/site";
import {
  STARTER_TEMPLATES,
  hasTemplatePreview,
  templatePreview,
  type TemplateStore,
} from "~/config/templates";

// An indexable gallery of every bundled starter template. The home page's
// Templates section shows one at a time behind a picker; this lists them all,
// each with its own #id so a template can be linked directly. Images are the
// same real exports in public/template-gallery/ (see config/templates.ts).
const COUNT = STARTER_TEMPLATES.length;
const TITLE = `${COUNT} App Store & Google Play Templates — ${SITE_NAME}`;
const DESCRIPTION = `Browse ${COUNT} App Store and Google Play screenshot templates built into Screenshot Bro. Choose a layout and replace the sample screens with your own.`;
const PREVIEW_SHOTS = 3;

export const meta: Route.MetaFunction = ({ matches }) =>
  mergeMeta(matches, [
    { title: TITLE },
    { name: "description", content: DESCRIPTION },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESCRIPTION },
    { property: "og:url", content: `${SITE_URL}/templates` },
    ...socialImageMeta("templates", TITLE),
    { name: "twitter:title", content: TITLE },
    { name: "twitter:description", content: DESCRIPTION },
  ]);

const BREADCRUMB_JSON_LD = buildBreadcrumbJsonLd([{ name: "Templates", path: "/templates" }]);

const ITEM_LIST_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${SITE_NAME} screenshot templates`,
  numberOfItems: COUNT,
  itemListElement: STARTER_TEMPLATES.map((template, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: template.name,
    url: `${SITE_URL}/templates#${template.id}`,
    image: `${SITE_URL}${templatePreview(template).shotUrls[0]}`,
  })),
});

const ALT_SUFFIX: Record<TemplateStore, string> = {
  appStore: "App Store screenshots with headlines and iPhone frames",
  googlePlay: "Google Play screenshots with headlines and Android phone frames",
};

export default function Templates() {
  const [store, setStore] = useState<TemplateStore>("appStore");
  const templates = STARTER_TEMPLATES.filter((template) => hasTemplatePreview(template, store));

  // A direct link can point to a template that only the other store offers.
  useEffect(() => {
    function openLinkedTemplate() {
      const id = window.location.hash.slice(1);
      if (!id || document.getElementById(id)) return;
      const template = STARTER_TEMPLATES.find((item) => item.id === id);
      if (!template) return;
      setStore(template.appStore ? "appStore" : "googlePlay");
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    }

    openLinkedTemplate();
    window.addEventListener("hashchange", openLinkedTemplate);
    return () => window.removeEventListener("hashchange", openLinkedTemplate);
  }, []);

  return (
    <ContentLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: BREADCRUMB_JSON_LD }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ITEM_LIST_JSON_LD }} />
      <div className="max-w-6xl mx-auto">
        <section className="text-center max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-accent-light font-mono">Templates</p>
          <h1 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-ink tracking-tight text-balance">
            {COUNT} screenshot templates, ready for your app
          </h1>
          <p className="mt-5 text-lg text-ink/60 leading-relaxed text-balance">
            Pick a template in {SITE_NAME} and replace the sample screens with your own.
            Customize the headlines, colors, and device frames to match your app.
          </p>
        </section>

        <div className="mt-10 flex justify-center">
          <TemplateStoreSwitch store={store} onChange={setStore} label="Choose a store to preview" />
        </div>

        <p className="mt-3 text-center text-sm text-ink/60" aria-live="polite">
          {templates.length} of {COUNT} templates for {store === "appStore" ? "iPhone" : "Android"}
        </p>

        <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {templates.map((template, index) => {
            const preview = templatePreview(template, store)!;
            return (
              <li key={template.id} id={template.id} className="scroll-mt-24">
                <figure className="soft-panel rounded-3xl p-4 h-full flex flex-col">
                  <div className="grid grid-cols-3 gap-2 overflow-hidden rounded-2xl">
                    {preview.shotUrls
                      .slice(0, PREVIEW_SHOTS)
                      .map((src, shot) => (
                        <img
                          key={src}
                          src={src}
                          alt={
                            shot === 0
                              ? `${template.name} template exported from ${SITE_NAME}: ${ALT_SUFFIX[store]}`
                              : ""
                          }
                          width={preview.shotWidth}
                          height={preview.shotHeight}
                          loading={index < 3 ? "eager" : "lazy"}
                          decoding="async"
                          className="w-full h-auto rounded-lg"
                        />
                      ))}
                  </div>
                  <figcaption className="mt-4 px-1">
                    <h2 className="font-display font-semibold text-ink">{template.name}</h2>
                    <p className="mt-1 text-xs text-ink/60 font-mono">
                      {preview.columns} screenshots · {preview.width}×{preview.height} px
                    </p>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>

        <div className="mt-16 text-center">
          <p className="text-ink/60">
            Pick a template in the <strong className="text-ink">New Project</strong> window (File ▸ New Project… on Mac).
            Templates are included on the free tier.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <ButtonLink href="/download" size="lg">
              <DownloadIcon /> Get {SITE_NAME}
            </ButtonLink>
            <ButtonLink href="/features" variant="secondary" size="lg">
              See every feature
            </ButtonLink>
          </div>
        </div>
      </div>
    </ContentLayout>
  );
}
