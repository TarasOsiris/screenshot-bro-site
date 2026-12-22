// Phone rows from Screenshot Bro's bundled templates. The app renders up to
// six screenshots per row. Each thumbnail shows the first three screenshots.
export type TemplateStore = "appStore" | "googlePlay";

type PhoneRow = {
  columns: number;
  width: number;
  height: number;
};

export type StarterTemplate = {
  id: string;
  name: string;
} & ({ appStore: PhoneRow; googlePlay?: PhoneRow } | { appStore?: never; googlePlay: PhoneRow });

export type TemplatePreview = PhoneRow & {
  shotWidth: number;
  shotHeight: number;
  thumbWidth: number;
  thumbHeight: number;
  shotUrls: string[];
  thumbUrl: string;
};

const GALLERY_VERSION = "0e012af7";
export const DEFAULT_STARTER_TEMPLATE_ID = "aurora";

export const STARTER_TEMPLATES: StarterTemplate[] = [
  { id: "amethyst", name: "Amethyst", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 10, width: 1080, height: 2160 } },
  { id: "aqua-motion", name: "Aqua Motion", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "arctic-glass", name: "Arctic Glass", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "atelier", name: "Atelier", appStore: { columns: 3, width: 1242, height: 2688 }, googlePlay: { columns: 3, width: 1080, height: 1920 } },
  { id: "aurora", name: "Aurora", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "bauhaus-studio", name: "Bauhaus Studio", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "blueprint", name: "Blueprint", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "candy-pop", name: "Candy Pop", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "citrus-pop", name: "Citrus Pop", appStore: { columns: 5, width: 1290, height: 2796 }, googlePlay: { columns: 5, width: 1080, height: 2160 } },
  { id: "clean", name: "Clean", appStore: { columns: 5, width: 1206, height: 2622 }, googlePlay: { columns: 5, width: 1080, height: 2160 } },
  { id: "clean-2", name: "Clean 2", appStore: { columns: 5, width: 1206, height: 2622 }, googlePlay: { columns: 5, width: 1080, height: 2160 } },
  { id: "copper-luxe", name: "Copper Luxe", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "cosmic-bloom", name: "Cosmic Bloom", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "crimson", name: "Crimson", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "cyber-grid", name: "Cyber Grid", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "dark-teal", name: "Dark Teal", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "deep-purple", name: "Deep Purple", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "duo-showcase", name: "Duo Showcase", appStore: { columns: 6, width: 1320, height: 2868 } },
  { id: "dusk", name: "Dusk", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "editorial-red", name: "Editorial Red", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "emerald", name: "Emerald", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "emerald-navy", name: "Emerald Navy", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "forest", name: "Forest", appStore: { columns: 6, width: 1290, height: 2796 }, googlePlay: { columns: 6, width: 1080, height: 2160 } },
  { id: "forma", name: "Forma", appStore: { columns: 3, width: 1242, height: 2688 }, googlePlay: { columns: 3, width: 1080, height: 1920 } },
  { id: "golden", name: "Golden", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 10, width: 1080, height: 2160 } },
  { id: "google-play", name: "Google Play", googlePlay: { columns: 3, width: 1080, height: 1920 } },
  { id: "graphite", name: "Graphite", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "green-pink", name: "Green Pink", appStore: { columns: 6, width: 1206, height: 2622 }, googlePlay: { columns: 6, width: 1080, height: 2160 } },
  { id: "ice-blue", name: "Ice Blue", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 10, width: 1080, height: 2160 } },
  { id: "indigo", name: "Indigo", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 10, width: 1080, height: 2160 } },
  { id: "indigo-noir", name: "Indigo Noir", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "iris", name: "Iris", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "lavender", name: "Lavender", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "lilac-haze", name: "Lilac Haze", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "midnight", name: "Midnight", appStore: { columns: 6, width: 1290, height: 2796 }, googlePlay: { columns: 6, width: 1080, height: 2160 } },
  { id: "mint-fresh", name: "Mint Fresh", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "monochrome", name: "Monochrome", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "navy", name: "Navy", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "navy-plum", name: "Navy Plum", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "neon-nights", name: "Neon Nights", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "nightfall", name: "Nightfall", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "noir", name: "Noir", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "noir-cobalt", name: "Noir Cobalt", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "obsidian", name: "Obsidian", appStore: { columns: 9, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "ocean-blue", name: "Ocean Blue", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "onyx", name: "Onyx", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "paper", name: "Paper", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "peach-sorbet", name: "Peach Sorbet", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "purple-gold", name: "Purple Gold", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "rainbow", name: "Rainbow", appStore: { columns: 10, width: 1206, height: 2622 }, googlePlay: { columns: 10, width: 1080, height: 2160 } },
  { id: "royal-blue", name: "Royal Blue", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "sapphire", name: "Sapphire", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "solar-flare", name: "Solar Flare", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "sorbet-split", name: "Sorbet Split", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "sports", name: "Sports", appStore: { columns: 5, width: 1320, height: 2868 }, googlePlay: { columns: 5, width: 1080, height: 2160 } },
  { id: "steel-blue", name: "Steel Blue", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "still", name: "Still", appStore: { columns: 3, width: 1242, height: 2688 }, googlePlay: { columns: 3, width: 1080, height: 1920 } },
  { id: "sunset", name: "Sunset", appStore: { columns: 6, width: 1290, height: 2796 }, googlePlay: { columns: 6, width: 1080, height: 2160 } },
  { id: "teal-amber", name: "Teal Amber", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "teal-noir", name: "Teal Noir", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "verdant-calm", name: "Verdant Calm", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "violet", name: "Violet", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
  { id: "volt", name: "Volt", appStore: { columns: 4, width: 1290, height: 2796 }, googlePlay: { columns: 4, width: 1080, height: 2160 } },
  { id: "white-indigo", name: "White Indigo", appStore: { columns: 10, width: 1290, height: 2796 }, googlePlay: { columns: 8, width: 1080, height: 2160 } },
];

export function hasTemplatePreview(template: StarterTemplate, store: TemplateStore): boolean {
  return !!template[store];
}

// Without a store filter, use the first available row for articles and search results.
export function templatePreview(template: StarterTemplate): TemplatePreview;
export function templatePreview(
  template: StarterTemplate,
  store: TemplateStore,
): TemplatePreview | undefined;
export function templatePreview(
  template: StarterTemplate,
  store: TemplateStore = template.appStore ? "appStore" : "googlePlay",
): TemplatePreview | undefined {
  const row = template[store];
  if (!row) return undefined;

  const android = store === "googlePlay";
  const shotHeight = 1000;
  const shotWidth = 2 * Math.round((row.width * shotHeight) / (2 * row.height));
  const base = `/template-gallery/${template.id}/${android ? "android-" : ""}`;
  const thumb = `/template-gallery/thumbs/${template.id}${android ? "-android" : ""}`;
  return {
    ...row,
    shotWidth,
    shotHeight,
    thumbWidth: Math.floor(shotWidth / 5) * 3,
    thumbHeight: 200,
    shotUrls: Array.from(
      { length: Math.min(row.columns, 6) },
      (_, index) => `${base}${index + 1}.webp?v=${GALLERY_VERSION}`,
    ),
    thumbUrl: `${thumb}.webp?v=${GALLERY_VERSION}`,
  };
}
