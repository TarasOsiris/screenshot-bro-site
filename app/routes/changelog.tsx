import type { Route } from "./+types/changelog";
import { Panel } from "~/components/ui/Panel";
import { SITE_NAME, SITE_URL } from "~/config/site";
import { ContentLayout } from "~/components/ContentLayout";
import { buildBreadcrumbJsonLd, mergeMeta } from "~/config/meta";
import { isLocaleCode, type LocaleCode } from "~/config/localization";
import { localeHref } from "~/config/localized-routes";
import { data, useLoaderData } from "react-router";

export async function loader({ params }: Route.LoaderArgs) {
  const locale = params.locale;
  if (locale && !isLocaleCode(locale)) {
    throw data("Not Found", { status: 404 });
  }
  return { locale: (locale || "en") as LocaleCode };
}

export const meta: Route.MetaFunction = ({ matches, params }) => {
  const locale = (params.locale || "en") as LocaleCode;
  const titles: Record<LocaleCode, string> = {
    en: `Changelog — ${SITE_NAME}`,
    es: `Historial de cambios — ${SITE_NAME}`,
    zh: `更新日志与版本历史 — ${SITE_NAME}`,
    ja: `更新履歴・リリースノート — ${SITE_NAME}`,
    de: `Changelog & Versionshinweise — ${SITE_NAME}`,
    fr: `Journal des modifications — ${SITE_NAME}`,
    pt: `Histórico de atualizações — ${SITE_NAME}`,
    it: `Changelog e note di rilascio — ${SITE_NAME}`,
    ko: `업데이트 내역 및 릴리즈 노트 — ${SITE_NAME}`,
    ar: `سجل التحديثات والإصدارات — ${SITE_NAME}`,
    hi: `अपडेट इतिहास और बदलाव — ${SITE_NAME}`,
    uk: `Історія змін — ${SITE_NAME}`,
    pl: `Historia zmian — ${SITE_NAME}`,
    tr: `Değişiklik Günlüğü — ${SITE_NAME}`,
    nl: `Changelog — ${SITE_NAME}`,
    id: `Log Perubahan — ${SITE_NAME}`,
    vi: `Nhật ký thay đổi — ${SITE_NAME}`,
    th: `บันทึกการเปลี่ยนแปลง — ${SITE_NAME}`,
    sv: `Ändringslogg — ${SITE_NAME}`,
    da: `Ændringslog — ${SITE_NAME}`,
    fi: `Muutosloki — ${SITE_NAME}`,
    no: `Endringslogg — ${SITE_NAME}`,
    cs: `Seznam změn — ${SITE_NAME}`,
    ro: `Istoric versiuni — ${SITE_NAME}`,
    ms: `Log Perubahan — ${SITE_NAME}`,
  };

  const descriptions: Record<LocaleCode, string> = {
    en: `What's new in ${SITE_NAME}. Release notes, new features, and improvements for the App Store screenshot designer for Mac, iPad and iPhone.`,
    es: `Novedades en ${SITE_NAME}. Notas de versión, nuevas funciones y mejoras para el diseñador de capturas de pantalla de App Store.`,
    zh: `${SITE_NAME} 最新更新动态。查看 Mac、iPad 与 iPhone 端 App Store 截图设计器的版本说明、新功能与性能改进。`,
    ja: `${SITE_NAME}の最新リリース情報。新機能、改善点、バグ修正などアップデート履歴を掲載しています。`,
    de: `Neuigkeiten in ${SITE_NAME}. Versionshinweise, neue Funktionen und Verbesserungen für macOS, iPadOS und iOS.`,
    fr: `Quoi de neuf dans ${SITE_NAME} ? Notes de version, fonctionnalités et correctifs pour Mac, iPad et iPhone.`,
    pt: `Novidades no ${SITE_NAME}. Notas de lançamento, novos recursos e melhorias para Mac, iPad e iPhone.`,
    it: `Novità in ${SITE_NAME}. Note di rilascio, nuove funzionalità e miglioramenti per Mac, iPad e iPhone.`,
    ko: `${SITE_NAME}의 새로운 소식. Mac, iPad 및 iPhone용 App Store 스크린샷 디자이너의 최신 릴리즈 노트와 개선 사항.`,
    ar: `كل جديد في ${SITE_NAME}. ملاحظات الإصدارات والميزات الجديدة والتحسينات لأجهزة Mac و iPad و iPhone.`,
    hi: `${SITE_NAME} में क्या नया है। Mac, iPad और iPhone के लिए ऐप स्टोर स्क्रीनशॉट डिज़ाइनर की नई सुविधाएँ और सुधार।`,
    uk: `Що нового в ${SITE_NAME}. Нотатки до релізів, нові функції та покращення дизайнера скриншотів App Store для Mac, iPad та iPhone.`,
    pl: `Co nowego w ${SITE_NAME}. Informacje o wydaniach, nowe funkcje i ulepszenia projektanta zrzutów ekranu App Store dla Maca, iPada i iPhone’a.`,
    tr: `${SITE_NAME} yenilikleri. Mac, iPad ve iPhone için App Store ekran görüntüsü tasarımcısına yönelik sürüm notları, yeni özellikler ve iyileştirmeler.`,
    nl: `Wat is er nieuw in ${SITE_NAME}. Release-opmerkingen, nieuwe functies en verbeteringen voor de App Store-screenshotdesigner voor Mac, iPad en iPhone.`,
    id: `Apa yang baru di ${SITE_NAME}. Catatan rilis, fitur baru, dan peningkatan untuk desainer tangkapan layar App Store untuk Mac, iPad, dan iPhone.`,
    vi: `Có gì mới trong ${SITE_NAME}. Ghi chú phát hành, tính năng mới và cải tiến cho trình thiết kế ảnh chụp màn hình App Store cho Mac, iPad và iPhone.`,
    th: `มีอะไรใหม่ใน ${SITE_NAME} บันทึกประจำรุ่น คุณสมบัติใหม่ และการปรับปรุงสำหรับเครื่องมือออกแบบภาพหน้าจอ App Store บน Mac, iPad และ iPhone`,
    sv: `Vad är nytt i ${SITE_NAME}. Versionsinformation, nya funktioner och förbättringar för App Store-skärmdumpsverktyget för Mac, iPad och iPhone.`,
    da: `Hvad er nyt i ${SITE_NAME}. Udgivelsesnoter, nye funktioner og forbedringer til App Store-skærmbilledeværktøjet til Mac, iPad og iPhone.`,
    fi: `Mitä uutta ${SITE_NAME}ssä. Julkaisutiedot, uudet ominaisuudet ja parannukset App Store -kuvakaappaustyökaluun Macille, iPadille ja iPhonelle.`,
    no: `Hva er nytt i ${SITE_NAME}. Utgivelsesnotater, nye funksjoner og forbedringer for App Store-skjermbildeverktøyet for Mac, iPad og iPhone.`,
    cs: `Co je nového v ${SITE_NAME}. Poznámky k verzi, nové funkce a vylepšení nástroje pro snímky obrazovky App Store pro Mac, iPad a iPhone.`,
    ro: `Ce este nou în ${SITE_NAME}. Note de versiune, funcții noi și îmbunătățiri pentru instrumentul de capturi de ecran App Store pentru Mac, iPad și iPhone.`,
    ms: `Apa yang baharu dalam ${SITE_NAME}. Nota keluaran, ciri baharu dan penambahbaikan untuk pereka bentuk tangkapan skrin App Store bagi Mac, iPad dan iPhone.`,
  };

  const title = titles[locale] || titles.en;
  const description = descriptions[locale] || descriptions.en;
  const url = `${SITE_URL}${localeHref(locale, "/changelog")}`;

  return mergeMeta(matches, [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ]);
};

type ChangelogEntry = {
  version: string;
  date: string;
  title: string;
  changes: { type: "added" | "improved" | "fixed"; text: string }[];
};

// Entries are stored without a final period. Without one they read as cut off.
function withPeriod(text: string) {
  return /[.!?…]$/.test(text) ? text : `${text}.`;
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: "4.31",
    date: "December 23, 2026",
    title: "Redesigned Templates and Faster Exports",
    changes: [
      { type: "improved", text: "All 64 starter templates have new layouts, colors, and captions. The previews show sample screens. Your new project has empty frames for your screenshots" },
      { type: "improved", text: "Mac exports render screenshots on the GPU, which makes them faster, most of all when shapes have shadows" },
      { type: "improved", text: "In large projects, typing, undo, switching languages, and adding, moving or deleting shapes take about half the work per change, and the editor uses less memory" },
      { type: "improved", text: "Zooming and scrolling through a long project do less work for each row" },
      { type: "fixed", text: "Creating a project from a template with iCloud storage on no longer freezes the New Project window" },
      { type: "fixed", text: "A template that cannot be copied now shows an error and returns you to your previous project instead of opening an empty one" },
      { type: "fixed", text: "Choosing a font in the Mac inspector no longer changes the previously selected text shape when both use the same font" },
      { type: "fixed", text: "Row names that contain an apostrophe are now fully removed from crash reports" },
    ],
  },
  {
    version: "4.30",
    date: "December 7, 2026",
    title: "Rulers, Guides and Safe Area",
    changes: [
      { type: "added", text: "View ▸ Show Rulers (⌃R) adds rulers to every row: click a ruler or drag out of it to place a guide, drag a guide to move it, and drag it back onto its ruler to remove it" },
      { type: "added", text: "A safe area for each row, with a per-screenshot override, marks the margin content should stay inside; shapes snap to its edges and to guides" },
      { type: "added", text: "Drag sideways on the X, Y, W or H label to scrub a value, holding Shift for steps of 10" },
      { type: "added", text: "App Store Connect and Google Play uploads can continue in the background, with their progress shown next to Export" },
      { type: "added", text: "Automation menus on projects and rows copy a ready-to-use prompt for connecting an AI agent to that project or row" },
      { type: "improved", text: "The language bar stays on one line and lists the languages that don't fit under a +N menu" },
      { type: "improved", text: "Adding an image to an empty image shape sizes the shape to the picture's proportions" },
      { type: "fixed", text: "Choosing a large background or fill image no longer freezes the app for several seconds" },
      { type: "fixed", text: "App Store uploads no longer stop with \"Too many screenshots\" when App Store Connect lists a screenshot twice" },
    ],
  },
  {
    version: "4.29",
    date: "November 18, 2026",
    title: "Faster Editing and Smoother Previews",
    changes: [
      { type: "improved", text: "In large projects, selecting, moving and editing shapes, undo, typing and inspector slider drags take about half the work per change, so the editor keeps up with you" },
      { type: "improved", text: "Scrolling a long project and changing zoom do less work for each row that comes into view" },
      { type: "improved", text: "The controls under each screenshot stay available in Preview and align with their tiles at every zoom level" },
      { type: "improved", text: "Clearer Quick Look and device visibility icons, a highlighted Edit/Preview switch for the selected row, and updated Preview guidance" },
      { type: "fixed", text: "Switching between Edit and Preview no longer flashes a loading placeholder or shifts the rows below" },
      { type: "fixed", text: "MCP agents reading or updating large projects no longer hold up the editor for the full request, and repeat requests reuse cached text measurements" },
    ],
  },
  {
    version: "4.28",
    date: "November 9, 2026",
    title: "App Store Experiments and Header Artwork",
    changes: [
      { type: "added", text: "An Experiment destination in the App Store Connect upload: pick or create a product page optimization experiment, create or replace one treatment, then submit it for review or start it from the done screen" },
      { type: "added", text: "Upload Product Page Header and Search Results artwork (iOS 27) to the version, a custom product page or an experiment treatment; the editor has presets for these sizes" },
      { type: "added", text: "Collapse or expand every row at once from View ▸ Collapse All Rows / Expand All Rows, the row menu, or by ⌥-clicking a row's chevron" },
      { type: "added", text: "MCP agents can manage App Store experiments and upload header and search artwork" },
      { type: "improved", text: "Retrying a failed App Store Connect or Google Play upload of an unchanged project no longer renders the screenshots again" },
      { type: "improved", text: "The done screen of both upload wizards has Back, to upload another selection" },
      { type: "improved", text: "The A/B testing beta's row variants are replaced by the Experiment destination; projects saved with variants open their variant rows as ordinary rows" },
    ],
  },
  {
    version: "4.27",
    date: "November 2, 2026",
    title: "A Shareable App Store Connect Upload Log",
    changes: [
      { type: "added", text: "An App Store Connect upload log: when an upload fails, click Details, then Share Log…, and send it to support; it is also under Settings ▸ App Store Connect ▸ Upload Log, and it never contains your API key or screenshots" },
      { type: "added", text: "MCP agents can move files to and from the app through the local server, so images and exports no longer depend on access to the app's container" },
      { type: "improved", text: "MCP tool descriptions now point agents to image replacement, which also reports the language it changed" },
      { type: "improved", text: "App Store A/B test uploads now always offer Details when an upload fails" },
    ],
  },
  {
    version: "4.26",
    date: "October 31, 2026",
    title: "Languages Keep Their Own Positions",
    changes: [
      { type: "improved", text: "Custom product page uploads turn on at most one row per screenshot set, starting with rows named for that page; rows named for other pages start off" },
      { type: "improved", text: "Custom product pages with no version now explain why instead of showing a bare name" },
      { type: "improved", text: "A more compact App Store sync plan: the issues panel shows the first two issues with Show N more, and each row's size summary sits beside its title" },
      { type: "fixed", text: "Moving a device or shape in the base language no longer shifts it in languages where you placed it yourself; anything you haven't moved in a language still follows the base" },
      { type: "fixed", text: "Nudge, group drag, align and center now apply to the language you are editing instead of changing the base language" },
    ],
  },
  {
    version: "4.25",
    date: "October 28, 2026",
    title: "Custom Product Page Uploads and Text Editor Fixes",
    changes: [
      { type: "added", text: "The upload wizard can send screenshots to an App Store custom product page" },
      { type: "added", text: "Create N Missing Locales adds every missing App Store language in one step" },
      { type: "added", text: "Screenshot Bro ▸ Rate Screenshot Bro on the App Store… opens the App Store review page directly (App Store builds)" },
      { type: "improved", text: "Redesigned App Store upload progress: a thumbnail and file name of the current screenshot, one overall count and a time-remaining estimate" },
      { type: "improved", text: "Uploads no longer wait for Apple to process each screenshot; the done screens say when Apple is still processing" },
      { type: "improved", text: "The one-time \"A quick favor?\" rating sheet is gone; the system rating prompt now appears only after a clean export or finished upload, once nothing else is on screen" },
      { type: "fixed", text: "Replace All could stop with a \"more than 10\" error while App Store Connect still counted screenshots that had just been deleted" },
      { type: "fixed", text: "Typing over a selection in the inline text editor used the shape's base font and color instead of the selected text's style" },
      { type: "fixed", text: "Lines jumped down while typing when the line height was below 1.0" },
      { type: "fixed", text: "Rich text now respects a line height of 1.0 or more on every paragraph, and mixed baseline offsets no longer cause uneven spacing" },
      { type: "fixed", text: "Ten incorrect translations of \"Rate on the App Store\" were corrected" },
    ],
  },
  {
    version: "4.24",
    date: "October 21, 2026",
    title: "iPhone Duo in MCP and a Direct Launch Hang Fix",
    changes: [
      { type: "improved", text: "The MCP catalog now lists the screenshot size and screen orientation of each device frame and can filter by size, so agents can find iPhone Duo frames" },
      { type: "improved", text: "MCP project creation rows now reject an unknown device frame or malformed size instead of accepting it" },
      { type: "fixed", text: "Resizing a device frame through MCP stretched the bezel and cropped the screenshot; frames now keep their aspect ratio" },
      { type: "fixed", text: "MCP edits to a closed project could leave behind unused images, and two edits made at once could drop one of them" },
      { type: "fixed", text: "The direct-download build could hang for several seconds at launch" },
    ],
  },
  {
    version: "4.23",
    date: "October 15, 2026",
    title: "A Much Bigger MCP Server and an Undo Crash Fix",
    changes: [
      { type: "added", text: "The MCP server can edit any project, not just the open one, and apply several edits in one undoable step with batch operations; undo and redo are available to agents, and a catalog tool lists the valid device frames, SVG presets, fonts, languages and screenshot sizes" },
      { type: "added", text: "The MCP server gained design tools: shadows and text plates, background images, duplicating shapes, rows and columns, moving columns, replacing images, changing every device at once and per-language layouts" },
      { type: "added", text: "The MCP server can read and update App Store listing metadata, upload to Google Play, and export one continuous image per row" },
      { type: "improved", text: "MCP tool arguments are now checked against each tool's schema, so an unknown or wrongly typed argument returns an error instead of being silently ignored" },
      { type: "improved", text: "The App Store Connect upload wizard no longer fills empty What's New fields with placeholder text" },
      { type: "improved", text: "Missing translations were filled in for Italian, Russian, Turkish, Ukrainian and Traditional Chinese" },
      { type: "fixed", text: "Pressing ⌘Z in a text field after using a multi-line text box (such as the per-language translation box) could crash the app" },
      { type: "fixed", text: "Text in a font that lacks some characters, such as Cyrillic in Familjen Grotesk, no longer gets uneven line spacing" },
      { type: "fixed", text: "A change synced from another device through iCloud could be missed when it arrived while the project list was being replaced" },
      { type: "fixed", text: "MCP fixes: z-order changes now work on any row, deleting a locked shape no longer reports success, and choosing a device frame also updates the device type and aspect ratio" },
    ],
  },
  {
    version: "4.22",
    date: "October 8, 2026",
    title: "30 New Languages, Apple Watch Upload and iCloud Fixes",
    changes: [
      { type: "added", text: "The app is now translated into 30 more languages, including Arabic, Hebrew, Hindi, Dutch, Polish, Swedish, Thai and Vietnamese" },
      { type: "added", text: "Apple Watch screenshots can be uploaded to App Store Connect: the six watch sizes are available as row size presets and in the \"Upload as\" picker" },
      { type: "improved", text: "The upload wizard blocks an upload that mixes Apple Watch sizes across languages and warns when existing screenshot sets on the version use another size, since Apple requires one watch size across every localization" },
      { type: "fixed", text: "The Apple Watch Ultra 3 frame now suggests 422×514 instead of the Ultra 1/2 size" },
      { type: "fixed", text: "Reordering the screenshots in a row keeps each image with the screenshot it belongs to — an image whose bleed hung off the first or last screenshot used to be left behind, sitting on top of whatever moved into its place" },
      { type: "fixed", text: "An App Store screenshot that Apple is still processing when the poll window ends is now kept rather than removed, so the next sync matches it by checksum instead of uploading it again" },
      { type: "fixed", text: "Fonts stored in iCloud are brought down to the Mac before they are registered, so a project using them no longer freezes the app while every font lookup waits" },
      { type: "fixed", text: "Projects stored in iCloud no longer hang the app when it is reactivated or when a preview, export or upload loads full-resolution images, because those files are now read off the main thread" },
      { type: "fixed", text: "Dropping an image the app cannot read no longer risks a crash" },
    ],
  },
  {
    version: "4.21",
    date: "October 7, 2026",
    title: "iPhone Duo and Per-Language Backgrounds",
    changes: [
      { type: "added", text: "iPhone Duo support — size presets for iPhone Duo Inner Display (2007×2853) and iPhone Duo Outer Display (1398×2034), iPhone Duo frames that suggest their own size, and imported screenshots at either size drop into the matching frame" },
      { type: "added", text: "App Store Connect uploads send iPhone Duo screenshots as their own display type, and the wizard warns when an iOS version would have none — Apple requires them in every submission from April 2027" },
      { type: "added", text: "The 6.9\" App Store slot now also accepts 1260×2736, the iPhone Air size Apple documents" },
      { type: "added", text: "Each language can have its own background image, for a row background or a template override, raster or SVG — fill mode, opacity, tiling and blur stay shared, and a Use English Image button — named for your base language — puts it back" },
      { type: "added", text: "The App Store Connect plan step flags, on each row, screenshot counts that differ from most of your locales, locales that would fall back to your primary language, and a primary language with no set — with a Fix that ticks the locales the row can reach" },
      { type: "added", text: "Bring to Front and Send to Back in a shape's right-click menu" },
      { type: "improved", text: "Create Version is offered for each platform that has no editable version, so you can start the next iOS release from the wizard even while a macOS version is editable" },
      { type: "improved", text: "Showcase export remembers the format, size, layout and background you last used, including a picked background image" },
      { type: "improved", text: "Auto-translating text that several shapes share translates it once" },
      { type: "fixed", text: "Clicking the Dock icon brings the editor window back even when another window — Settings, Help, or one on a different display — is open" },
      { type: "fixed", text: "A row with many image or device layers no longer stalls the editor as it redraws" },
      { type: "fixed", text: "Reloading projects from iCloud no longer blocks the app while the container is still downloading" },
      { type: "fixed", text: "Cancelling a Google Play upload now abandons its edit, instead of leaving an open edit behind in your Play Console" },
      { type: "fixed", text: "A project deleted on another device while you had it open is closed, instead of staying on screen and being saved into the next project you open" },
      { type: "fixed", text: "A save still in the queue can no longer bring back a project you just deleted" },
      { type: "fixed", text: "An upload now sends what the project holds when it runs: rows that lost screenshots after you planned the upload can't run past their end, rows you removed are skipped and left out of the progress, and a plan that no longer applies stops instead of uploading something you never reviewed" },
    ],
  },
  {
    version: "4.20",
    date: "October 3, 2026",
    title: "Translations That Fit Themselves",
    changes: [
      { type: "added", text: "A translation written through the MCP server is now fitted to its box automatically — a per-language font shrink, then a taller box where there is free room, never off the canvas or over another shape" },
      { type: "added", text: "The Google Play upload plan badges each language with what the live listing already holds for that row's image type: No screenshots, None in this size, or the number already on Google Play" },
      { type: "added", text: "TestFlight builds show a note thanking testers and linking to the App Store version once it is live; Not Now snoozes it for a day" },
      { type: "improved", text: "Shortening or clearing a translation gives back the room an earlier auto-fit took, however it was written — typing, auto-translate, reset or the MCP server" },
      { type: "fixed", text: "Auto-translating text that contains a blank line no longer loses that line" },
      { type: "fixed", text: "Auto-translating text that uses icon-font glyphs no longer alters them, and a translation no longer keeps a stray marker character" },
    ],
  },
  {
    version: "4.19",
    date: "October 2, 2026",
    title: "Image Cropping, Fitted Text and Rebuilt Templates",
    changes: [
      { type: "added", text: "Crop, pan and zoom the picture inside an image shape — double-click it, or pick Crop in the properties bar, the inspector or the context menu; drag to pan, trim the frame with the edge and corner handles, and zoom up to 5×" },
      { type: "added", text: "A crop is a per-language override, so cropping in one language leaves the picture where it was in the others, and Reset Crop grows the frame back around the whole picture" },
      { type: "added", text: "Arrow keys pan the picture while cropping, as an undo step of their own" },
      { type: "added", text: "Shrink to Fit scales a text shape down, to no less than half size, until every line fits its box — measured per language, so the editor, preview and export agree" },
      { type: "added", text: "A warning badge on the canvas and a Doesn't fit label in Edit Translations flag text that no longer fits its box, whose last lines were dropped silently before; both upload wizards warn about it too" },
      { type: "added", text: "The interface is now also available in Russian, Ukrainian, Italian, Traditional Chinese and Turkish" },
      { type: "added", text: "Outline controls on text shapes, and a Fill of either a color or a gradient" },
      { type: "added", text: "Project Colors and Document Colors in the color pickers for fills, gradient stops, outlines, shadows and text — save the colors a project uses and reuse them anywhere" },
      { type: "added", text: "Import Localized Screenshots… in the row menu, or drop a folder on a row: it reads one subfolder per language, or a language code in each file name, and imports every language in one step after showing you the plan" },
      { type: "added", text: "Settings ▸ Export ▸ File layout ▸ fastlane writes one folder per App Store language, numbered across rows, ready for fastlane deliver" },
      { type: "added", text: "A direct-download build of the Mac app, sold from the website and updated in place from Settings ▸ About ▸ Updates; About names which build you are running" },
      { type: "added", text: "The App Store Connect upload plan badges each locale with what the selected version already holds for that row's display type: No screenshots, None in this size, or the number already in the version" },
      { type: "added", text: "Copy Agent Prompt on the upload wizards' text-overflow warning hands an AI assistant every overflowing text box, with its base and per-language text, and the steps to fix them" },
      { type: "added", text: "The MCP server reads and writes per-range text formatting, so an assistant can restyle part of a text shape instead of all of it" },
      { type: "improved", text: "Built-in templates have copy of their own, a caption on every screenshot, larger and higher-contrast text, and an iPad or Android row where they had none" },
      { type: "improved", text: "The template picker groups templates by style — Minimal, Playful, Editorial, Gradient, Colorful, Dark and Device Showcase — with sharper preview cards, a uniform card size, and double-click to create the project" },
      { type: "improved", text: "Inspector rows center every label on its control, and Shadow, 3D Device and Text Background use the same label-and-value rows as the rest of the panel" },
      { type: "improved", text: "While a picture is being cropped its crop controls lead the properties bar, and the canvas pill carries its own Done button for iPhone and iPad" },
      { type: "improved", text: "The language picker names each language by its full identifier, so Simplified and Traditional Chinese no longer both read 中文" },
      { type: "improved", text: "Google Play upload errors and image-save failures read as whole translated sentences instead of splicing English phrases into them" },
      { type: "improved", text: "Showcase sizes and presets, Matte and Glossy, gradient preset names, Google Play validator messages, shortcut captions and device picker labels are translated instead of English-only" },
      { type: "improved", text: "The eight languages added before this release were reviewed string by string against where each one actually appears" },
      { type: "fixed", text: "Pasting an image no longer hangs the app while the app you copied from hands it over, and copying a non-image file no longer pastes an older shape instead" },
      { type: "fixed", text: "Editing text inline no longer crashes when the replacement text is shorter than what it replaced" },
      { type: "fixed", text: "Rendering a row that holds a rotated device or image shape no longer quits the app" },
      { type: "fixed", text: "A background image set to Fill no longer bleeds past the edges of the screenshot it belongs to" },
      { type: "fixed", text: "An App Store Connect upload no longer gives up on a screenshot the store is still processing, which deleted a healthy upload and failed the sync" },
      { type: "fixed", text: "A saved export folder on an unplugged drive is kept instead of forgotten, and one moved to the Trash is treated as gone instead of exported into" },
    ],
  },
  {
    version: "4.18",
    date: "September 27, 2026",
    title: "A/B Testing Beta and Snapping Resize Handles",
    changes: [
      { type: "added", text: "A/B testing beta — turn it on in Settings ▸ Beta to build variants of your rows and upload them as an App Store product page experiment, or export them for a Google Play store listing experiment" },
      { type: "added", text: "About pane in Settings with links to rate the app, contact support, the website, X, Threads, and Discord, plus More Apps from the same developer" },
      { type: "added", text: "Reset button on the Letter Spacing control" },
      { type: "improved", text: "Resize handles snap to other shapes' edges and centers and to the template bounds, showing the same guides a move does" },
      { type: "fixed", text: "Deleting unused screenshot files from a project stored in iCloud no longer silently fails, leaving them behind to take up space" },
    ],
  },
  {
    version: "4.17",
    date: "September 24, 2026",
    title: "Full-Size Row Export Without the Freeze",
    changes: [
      { type: "added", text: "A short note from the developer with a direct link to write a review, shown once after your second export" },
      { type: "fixed", text: "Exporting a full-size row no longer freezes the app for seconds on wide rows — they are rendered one screenshot at a time" },
      { type: "fixed", text: "The Google Play preflight panel and confirmation dialog now count the screenshots that will really be uploaded when two of your languages map to the same Play language" },
    ],
  },
  {
    version: "4.16",
    date: "September 19, 2026",
    title: "Variable Fonts and Per-Language Overrides",
    changes: [
      { type: "added", text: "Imported variable fonts now offer every weight they contain, instead of only their first (often Thin) instance" },
      { type: "added", text: "Replace SVG in the SVG shape's right-click menu" },
      { type: "added", text: "Every control the current language overrides is tinted amber, in the inspector and the properties bar, with a chip beside the shape's name naming the language and counting what it overrides" },
      { type: "added", text: "The chip's reset menu puts a single overridden property back to the base language, or all of them at once" },
      { type: "added", text: "Row headers count the shapes the current language overrides and select them when clicked; hovering one outlines it amber" },
      { type: "added", text: "Text color for a multi-selection, in both the properties bar and the selection inspector" },
      { type: "added", text: "All/None button on each row's locale and language list in the App Store Connect and Google Play upload wizards" },
      { type: "added", text: "The App Store Connect upload wizard flags locales that have no screenshots for the size being uploaded" },
      { type: "added", text: "Fix buttons on the upload wizard's warnings, for unselected App Store locales and for a row whose display type doesn't match" },
      { type: "improved", text: "Replacing an SVG keeps its custom color, rotation, opacity, shadow, and outline, and fits the new artwork inside the old frame without stretching" },
      { type: "improved", text: "Paste Text Style applies to every selected text shape at once" },
      { type: "improved", text: "Position, size and rotation readouts follow a shape while you drag, resize or rotate it, instead of updating when you let go" },
      { type: "improved", text: "Inspector section headers toggle from anywhere along the row" },
      { type: "improved", text: "Google Play's language rows use the same checkboxes as App Store Connect, so the two upload wizards match" },
      { type: "improved", text: "The upload wizards' warning banner no longer shifts the rows below it when it appears or goes away" },
      { type: "improved", text: "The upload wizards report one warning per row naming every affected language, instead of repeating the same line for each locale" },
      { type: "fixed", text: "Changing the weight of text in bundled DM Sans and Raleway templates no longer turns it Thin" },
      { type: "fixed", text: "3D device screens now show your screenshot at its true colors" },
      { type: "fixed", text: "A Google Play upload no longer reports a row as clashing with itself when two of your project languages map to one Play language" },
      { type: "fixed", text: "A Google Play upload cut off by a dropped connection now says the request never completed and nothing was published, instead of blaming the package name, image type, or language" },
      { type: "fixed", text: "Mistranslated interface terms — among them Settings ▸ General, Reset, Language, and Inspector in Persian, Chinese, Japanese, Korean, and Portuguese — now use the right word" },
      { type: "fixed", text: "On iPad, opening App Store Connect settings from the upload wizard no longer shows an empty page" },
    ],
  },
  {
    version: "4.15",
    date: "September 14, 2026",
    title: "iPhone 18 Pro and iPhone Duo Frames",
    changes: [
      { type: "added", text: "iPhone 18 Pro and 18 Pro Max device frames in Black, Burgundy, Glacier, and Silver" },
      { type: "added", text: "iPhone Duo device frames in Night Sky and Star White — inner screen, closed (cover screen), and open back view" },
      { type: "added", text: "Duo Showcase template" },
      { type: "added", text: "Show in Finder for an image shape's file, right from the canvas context menu on Mac" },
      { type: "improved", text: "Showcase and row export folders are named after the project, so exports from different projects no longer collide" },
      { type: "improved", text: "The add-image button sits centered on the device's screen, even on frames where the screen is off-center" },
      { type: "fixed", text: "A project created on one device no longer vanishes when two devices update the project list at the same time" },
      { type: "fixed", text: "Projects still downloading from iCloud are no longer flagged as having missing images" },
      { type: "fixed", text: "VoiceOver and Voice Control can now reach the position and size fields, align pickers, and other unlabeled controls" },
    ],
  },
  {
    version: "4.14",
    date: "September 10, 2026",
    title: "Six New Templates and Sturdier Screenshot Sync",
    changes: [
      { type: "added", text: "Six new templates — Atelier, Still, and Forma editorial collections plus Volt, Onyx, and Sorbet" },
      { type: "added", text: "21 more bundled templates now ship, and the whole collection is redrawn on a shared type scale with Google Play–ready Android rows" },
      { type: "added", text: "Create the next App Store version, or a missing App Store locale, without leaving the upload wizard" },
      { type: "added", text: "Replace All option for App Store screenshot sync" },
      { type: "improved", text: "Real progress while a screenshot sync is being prepared, instead of a bar stuck at zero" },
      { type: "improved", text: "The MCP agent prompt is shown in Settings with its access token masked" },
      { type: "fixed", text: "Screenshot sync survives App Store Connect rate limits, and an interrupted sync is safe to retry" },
      { type: "fixed", text: "Long-running MCP agent calls no longer time out" },
      { type: "fixed", text: "Freeze that could occur while iCloud scanned your projects" },
      { type: "fixed", text: "iCloud images that hadn't finished downloading could be cleaned up, leaving empty device frames in synced projects" },
    ],
  },
  {
    version: "4.13",
    date: "September 6, 2026",
    title: "iCloud Project List Safety",
    changes: [
      { type: "improved", text: "Projects created from a template keep only the template fonts they actually use, so they take up less space" },
      { type: "fixed", text: "Rare issue where projects could be renamed \"Recovered Project\" if the app opened before iCloud Drive finished syncing" },
    ],
  },
  {
    version: "4.12",
    date: "September 5, 2026",
    title: "Trackpad Scrolling Returns",
    changes: [
      { type: "fixed", text: "Two-finger trackpad scrolling across a row's canvases works again" },
      { type: "fixed", text: "Crash when using Writing Tools right after editing text on the canvas" },
    ],
  },
  {
    version: "4.11",
    date: "September 3, 2026",
    title: "Searchable Help",
    changes: [
      { type: "added", text: "The Help window is searchable, with highlighted matches and \"See also\" links between related topics" },
      { type: "added", text: "\"?\" buttons in Settings and the export sheets open Help at the matching topic" },
      { type: "improved", text: "Help now covers collapsing rows, the project file menu, per-row App Store Connect exclusion, gradient and image fills on shapes, uppercase text, base-language switching, and more" },
      { type: "improved", text: "Spanish is fully translated throughout the app" },
      { type: "improved", text: "Opening picked image files no longer blocks the editor" },
    ],
  },
  {
    version: "4.10",
    date: "September 2, 2026",
    title: "A Faster Editor",
    changes: [
      { type: "improved", text: "Scrolling large projects is much smoother" },
      { type: "improved", text: "Collapsing and expanding rows, and showing or hiding the properties bar, are instant" },
      { type: "improved", text: "Dragging sliders is smoother, and 3D device frames render without blocking the interface" },
      { type: "fixed", text: "The drop-shadow control is back in the properties bar when a single shape is selected" },
    ],
  },
  {
    version: "4.9",
    date: "August 30, 2026",
    title: "Persian Interface",
    changes: [
      { type: "added", text: "Persian interface language — the app's first right-to-left UI, with the canvas kept left-to-right so layouts render the same for everyone" },
      { type: "fixed", text: "The project list repairs itself if its index is lost or damaged, so projects no longer disappear from the home screen" },
    ],
  },
  {
    version: "4.8",
    date: "August 27, 2026",
    title: "Instant Zoom",
    changes: [
      { type: "improved", text: "Zoom responds instantly, and the template bar collapses one control at a time as space gets tight" },
      { type: "improved", text: "Opening a project shows progress right away, phase by phase, instead of pausing on a blank canvas" },
      { type: "improved", text: "Smaller Mac device frames and a memory-capped frame cache — lower memory use and a lighter download" },
      { type: "fixed", text: "VoiceOver and alert fixes throughout the editor" },
    ],
  },
  {
    version: "4.7",
    date: "August 26, 2026",
    title: "Dynamic Type on iPad",
    changes: [
      { type: "added", text: "Dynamic Type support on iPad" },
      { type: "improved", text: "Typing on iPad no longer redraws the whole shape on every selection change" },
      { type: "fixed", text: "VoiceOver labels for icon-only buttons, the image drop area, the add-row button, and the row disclosure chevron" },
      { type: "fixed", text: "Language search ignores accents — \"francais\" now finds Français" },
      { type: "fixed", text: "Percentage fields use your region's decimal separator, so typing 12,5 is no longer discarded" },
    ],
  },
  {
    version: "4.6",
    date: "August 25, 2026",
    title: "Typed Position & Size, Marquee Selection",
    changes: [
      { type: "added", text: "X, Y, W, and H fields in the properties bar — type a shape's exact position and size; devices keep their proportions" },
      { type: "added", text: "Marquee selection on Mac — drag across empty canvas to select shapes, Shift-drag to add to the selection" },
      { type: "improved", text: "Importing screenshots no longer freezes the editor; rows fill in as each image lands" },
      { type: "improved", text: "Large selections stay fast — Select All and group drags no longer bog down the editor" },
    ],
  },
  {
    version: "4.5",
    date: "August 23, 2026",
    title: "Undo Crash Fix and Faster SVGs",
    changes: [
      { type: "improved", text: "SVGs render in the background, so complex artwork no longer stalls the editor" },
      { type: "fixed", text: "Crash when pressing Cmd+Z after editing a translation or another text field" },
    ],
  },
  {
    version: "4.4",
    date: "August 21, 2026",
    title: "A Clearer Upload Review",
    changes: [
      { type: "improved", text: "App Store Connect Review Changes groups screenshots by version, device, and locale, with one compact row per locale" },
      { type: "improved", text: "Unchanged locales tuck behind \"Show unchanged\", and Select All Changed / Deselect All replace dozens of clicks" },
      { type: "improved", text: "Screenshot previews load only for the rows you open" },
      { type: "improved", text: "Anonymous product analytics to learn which features get used — no project names, text, or screenshots are sent" },
      { type: "fixed", text: "A single temporary App Store Connect or Google Play error no longer aborts the whole upload — requests are retried" },
      { type: "fixed", text: "Stalled uploads no longer hang indefinitely" },
      { type: "fixed", text: "Flags now show for region-specific App Store locales like de-DE and es-MX" },
    ],
  },
  {
    version: "4.3",
    date: "August 20, 2026",
    title: "Safer Sync and Easier Support",
    changes: [
      { type: "added", text: "Settings ▸ General ▸ Copy Diagnostics — a ready-to-paste block for support emails" },
      { type: "fixed", text: "Turning iCloud sync on or off can no longer silently drop projects when the project list hasn't finished downloading" },
      { type: "fixed", text: "A project that fails to load is no longer overwritten by the next autosave" },
    ],
  },
  {
    version: "4.2",
    date: "August 19, 2026",
    title: "Stability Sweep",
    changes: [
      { type: "fixed", text: "Background gradient and image settings are no longer lost when you switch background styles and save" },
      { type: "fixed", text: "Undo after an iCloud sync no longer restores pre-sync content over another device's edits" },
      { type: "fixed", text: "Showcase export no longer drops the background image picked in the export sheet" },
      { type: "fixed", text: "Text shapes no longer render blank intermittently in exports; blur and shadows now match the canvas exactly" },
      { type: "fixed", text: "Edits made right before quitting are saved reliably" },
      { type: "fixed", text: "Store uploads no longer abort midway, leak temporary files, or write to the wrong row" },
      { type: "fixed", text: "Google Play uploads with unreadable source images are caught up front instead of failing mid-upload" },
      { type: "fixed", text: "Dragging the blur slider is now a single undo step instead of one per tick" },
      { type: "fixed", text: "Switching projects no longer freezes while an iCloud project is being saved" },
      { type: "improved", text: "Faster launch — font scanning no longer blocks startup" },
      { type: "improved", text: "Help window brought up to date with the shipped feature set, including a new Showcase Export section" },
      { type: "improved", text: "Exports encode in the background, so the app stays responsive during large exports" },
      { type: "improved", text: "Roughly 5 MB smaller download — landscape device frames are now derived from the portrait artwork" },
      { type: "improved", text: "Major internal restructuring across the app for long-term stability" },
    ],
  },
  {
    version: "4.1",
    date: "August 16, 2026",
    title: "No More Upload Hangs",
    changes: [
      { type: "fixed", text: "App no longer hangs during Google Play and App Store Connect uploads" },
      { type: "fixed", text: "Remaining UI freezes during export rendering" },
      { type: "improved", text: "Failures are now reported automatically so issues get diagnosed and fixed faster" },
    ],
  },
  {
    version: "4.0",
    date: "August 15, 2026",
    title: "Landscape Imports and Upload Safety",
    changes: [
      { type: "added", text: "Automatic crash reporting to catch and fix issues faster" },
      { type: "improved", text: "Landscape screenshots are framed with a landscape device on import" },
      { type: "fixed", text: "App Store uploads no longer go out with missing device frames" },
    ],
  },
  {
    version: "3.9",
    date: "August 14, 2026",
    title: "Smart App Store Screenshot Sync",
    changes: [
      { type: "added", text: "App Store upload is now a true sync — screenshots are matched by checksum and only actual changes are uploaded, reordered, or removed" },
      { type: "added", text: "Review-changes screen shows unchanged, moved, new, and removed screenshots with previews before anything touches App Store Connect" },
      { type: "added", text: "Metadata-only upload mode — push App Store copy without re-uploading screenshots" },
      { type: "added", text: "Single-screenshot App Store uploads" },
      { type: "added", text: "MCP tools to preview and apply the App Store screenshot sync from an AI agent" },
      { type: "improved", text: "Background override opens in a popover so the canvas stays visible while you edit" },
    ],
  },
  {
    version: "3.8",
    date: "August 5, 2026",
    title: "Docked iPad Panels",
    changes: [
      { type: "improved", text: "iPad properties panels dock above the bar instead of opening a dimming sheet" },
      { type: "fixed", text: "Font-size field no longer flattens mixed text sizes when a selection contains more than one size" },
    ],
  },
  {
    version: "3.7",
    date: "July 28, 2026",
    title: "App Store Metadata via MCP",
    changes: [
      { type: "added", text: "MCP tools for editing App Store Connect description metadata" },
      { type: "improved", text: "\"Open Settings\" from the upload flow lands directly on the App Store Connect tab" },
      { type: "improved", text: "Internal restructuring of the editor and upload code for stability" },
      { type: "fixed", text: "Crash in release builds caused by a compiler optimization" },
    ],
  },
  {
    version: "3.6",
    date: "July 20, 2026",
    title: "In-App MCP Server, Ten New Templates, and a Faster Editor",
    changes: [
      { type: "added", text: "In-app MCP server on macOS — an opt-in, token-protected way to let AI agents like Claude drive the editor directly, with a new Settings ▸ Automation tab" },
      { type: "added", text: "Ten new bundled project templates" },
      { type: "added", text: "Outline support for image shapes" },
      { type: "added", text: "Automation/MCP and Google Play topics in the Help window" },
      { type: "added", text: "Per-screenshot toggles in showcase export for single-row projects" },
      { type: "improved", text: "Settings redesigned with a sidebar layout" },
      { type: "improved", text: "Multi-locale export is significantly faster" },
      { type: "improved", text: "Smoother editing — autosave runs in the background and drags no longer re-render entire rows" },
      { type: "improved", text: "Undoing a single-row shape edit no longer touches other rows" },
      { type: "improved", text: "Selected shape's handles always stay on top and grabbable" },
      { type: "improved", text: "Upload wizard shows metadata tabs for every version instead of skipping the step" },
    ],
  },
  {
    version: "3.5",
    date: "July 6, 2026",
    title: "Upload Flow Cleanup",
    changes: [
      { type: "improved", text: "Simplified App Store Connect upload flow" },
      { type: "improved", text: "Unified styling across the bottom shape-properties bar" },
    ],
  },
  {
    version: "3.4",
    date: "June 30, 2026",
    title: "Upload Wizard Polish",
    changes: [
      { type: "improved", text: "\"What's New\" now appears at the top of the This Version metadata section" },
      { type: "improved", text: "Upload wizard remembers which row plan cards you expanded" },
      { type: "improved", text: "Removed crash-prone code paths across the app" },
    ],
  },
  {
    version: "3.2 / 3.3",
    date: "June 27, 2026",
    title: "All-New iPhone Onboarding",
    changes: [
      { type: "improved", text: "Redesigned iPhone onboarding — real-UI illustrations, a template marquee, bigger device previews, and landscape support" },
      { type: "fixed", text: "Paywall no longer stays stuck after finishing onboarding" },
      { type: "fixed", text: "Paywall flicker on launch, with a polished purchase celebration" },
    ],
  },
  {
    version: "3.1",
    date: "June 24, 2026",
    title: "iPhone Fixes and Editor Shortcuts",
    changes: [
      { type: "added", text: "Edit/View mode toggle in the iPhone editor" },
      { type: "added", text: "Delete key removes the selected shapes" },
      { type: "improved", text: "Translations table scrolls smoothly with a visible scrollbar, even on large grids" },
      { type: "fixed", text: "App Store builds on iOS were iPad-only — the iPhone app is now included" },
      { type: "fixed", text: "Canvas no longer blinks when switching between edit and view modes" },
    ],
  },
  {
    version: "3.0",
    date: "June 21, 2026",
    title: "Upload to Google Play",
    changes: [
      { type: "added", text: "Google Play upload — push finished screenshots straight to the Play Store, with platform-aware upload windows" },
      { type: "added", text: "Google Play graphics bundled template" },
      { type: "added", text: "Per-row \"Exclude when uploading to App Store Connect\" toggle" },
      { type: "added", text: "Center any element from the context menu" },
      { type: "improved", text: "New app icon built with Apple's Icon Composer" },
      { type: "improved", text: "Selected row stands out with a two-tone tinted header and accent rules" },
      { type: "improved", text: "Upload preflight groups screenshots by source row instead of by locale" },
      { type: "improved", text: "App Store Connect metadata page defaults to the base locale, pinned on top" },
      { type: "improved", text: "Faster canvas thanks to cached SVG and device snapshot renders" },
      { type: "improved", text: "iPhone editor polish: row title header, resizable bottom sheet, and a tidier locale toolbar" },
      { type: "fixed", text: "Generic Android frames no longer lose their image-adapted aspect on export" },
    ],
  },
  {
    version: "2.9",
    date: "June 11, 2026",
    title: "Text Backgrounds, Per-Text Localization, and Project Starring",
    changes: [
      { type: "added", text: "Text background controls — add a colored highlight behind any text shape" },
      { type: "added", text: "Star projects to pin your favorites to the top of the switcher, on both Mac and iPad" },
      { type: "added", text: "Per-text localization popover in the shape properties bar for quickly translating a single text shape" },
      { type: "added", text: "Change a project's base language" },
      { type: "added", text: "Apply an imported custom font to the selected shapes straight from the properties bar" },
      { type: "added", text: "App version is now shown in Settings" },
      { type: "improved", text: "Rich-text formatting is now undoable, and the formatting bar stays visible the whole time you're editing text" },
      { type: "improved", text: "Cmd+Z / Cmd+Shift+Z route through document undo while still deferring to text editors" },
      { type: "improved", text: "Translations are guarded against wrong-language substitution; rich-text translations are recognized and shown read-only" },
      { type: "improved", text: "App Store Connect upload fans out to every matching locale at once" },
      { type: "fixed", text: "Reordering templates no longer detaches shapes or drops rapid clicks" },
      { type: "fixed", text: "Project deletions now stick across iCloud sync" },
      { type: "fixed", text: "Translation banner no longer re-fires every time you return to a non-base locale" },
      { type: "fixed", text: "Horizontal row scrolling no longer goes missing on launch" },
      { type: "fixed", text: "Rich-text formatting undo works on the first edit after opening a project" },
    ],
  },
  {
    version: "2.8",
    date: "June 6, 2026",
    title: "iPad Onboarding, App Store Connect Upload on iPad, and Export Destinations",
    changes: [
      { type: "added", text: "App Store Connect upload now works on iPad and iPhone" },
      { type: "added", text: "Full-screen multi-step onboarding flow on iPad" },
      { type: "added", text: "Export destination chooser on iPad — save to Photos, Files, or the share sheet" },
      { type: "added", text: "Nightfall bundled template" },
      { type: "improved", text: "In-place rich text editing on iPad with a docked formatting bar" },
      { type: "improved", text: "Larger gradient editor controls and a refined angle wheel" },
      { type: "improved", text: "iCloud sync no longer blocks the UI; project thumbnails load asynchronously" },
      { type: "improved", text: "App Store Connect upload wizard: collapsible preflight panel and per-row plan cards" },
      { type: "improved", text: "Shadow presets keep your current shadow color" },
      { type: "improved", text: "Row inspector sidebar remembers its open/closed state" },
      { type: "improved", text: "Crisper template thumbnails on Retina displays" },
      { type: "improved", text: "First launch shows a Create Project screen instead of auto-creating a project" },
      { type: "fixed", text: "Showcase and export backgrounds render correctly on iPad" },
      { type: "fixed", text: "Toolbar no longer takes several seconds to appear on first iPad project open" },
      { type: "fixed", text: "Context-menu previews are correct at every zoom level" },
    ],
  },
  {
    version: "2.7",
    date: "June 3, 2026",
    title: "Screenshot Bro Comes to iPad & iPhone",
    changes: [
      { type: "added", text: "Full iPad and iPhone app — the complete editor on iPadOS/iOS, sharing the same projects and templates" },
      { type: "added", text: "Touch-first iPad UI: Projects home screen, adaptive toolbar, larger touch targets, and export via the share sheet" },
      { type: "added", text: "Configurable drop shadows for device frames, editable across multi-selections" },
      { type: "added", text: "Per-row Edit/Preview mode toggle" },
      { type: "added", text: "Cmd+B/I/U formatting shortcuts for inline text selections" },
      { type: "added", text: "Portuguese (Portugal) screenshot locale" },
      { type: "improved", text: "Translation table cells are multiline with a stable caret, and line breaks survive auto-translation" },
      { type: "improved", text: "Editor chrome appears immediately on project open instead of waiting for images" },
      { type: "improved", text: "Selecting an SVG preset auto-enables its color override" },
      { type: "improved", text: "Refreshed Rainbow template" },
      { type: "fixed", text: "Opacity, rotation, and size edits no longer land on the wrong shape after changing selection" },
      { type: "fixed", text: "Language bar no longer forces the window taller than the screen" },
      { type: "fixed", text: "Quick Look arrow keys are no longer swallowed by shape nudging" },
    ],
  },
  {
    version: "2.6",
    date: "May 13, 2026",
    title: "Shape Lock, Inline Locale Bar, and Export Filename Suffixes",
    changes: [
      { type: "added", text: "Freeform-style shape Lock with pixel-perfect selection handles" },
      { type: "added", text: "\"Match Size to Selected Devices\" right-click action to resize a row to its device shapes" },
      { type: "added", text: "\"Translate Selected to All Languages\" action, with unified language terminology across the app" },
      { type: "added", text: "Optional locale code and custom suffix appended to exported screenshot filenames" },
      { type: "added", text: "SF Symbol icons in canvas and row context menus" },
      { type: "improved", text: "Locale switcher moved out of the toolbar into an inline flag-chip bar" },
      { type: "improved", text: "Shape properties bar split into per-control sections, with a rotation reset" },
      { type: "improved", text: "Font picker renders each entry in its own typeface" },
      { type: "improved", text: "Locked shapes are skipped during bulk operations and multi-select drags" },
      { type: "improved", text: "Screenshot drops honor the row's Android default" },
      { type: "improved", text: "RevenueCat user ID shown in the Purchase settings tab" },
      { type: "fixed", text: "Shapes that span into neighboring templates are preserved when a template is deleted" },
    ],
  },
  {
    version: "2.5",
    date: "May 9, 2026",
    title: "Onboarding Coach Marks, Help Window, and 3D Device Polish",
    changes: [
      { type: "added", text: "Interactive onboarding coach marks after the welcome modal" },
      { type: "added", text: "Comprehensive Help window covering core editor features" },
      { type: "added", text: "iPhone 17 Pro Max 3D device frame" },
      { type: "added", text: "Editable text field for shape rotation degrees" },
      { type: "added", text: "Post-purchase celebration sheet" },
      { type: "added", text: "Subscription tier details on the paywall, with a consolidated App Store Connect API Key UI" },
      { type: "added", text: "Periodic App Store review prompt after sustained use" },
      { type: "improved", text: "3D device controls unified into a single popover; size is preserved across orientation flips" },
      { type: "improved", text: "3D device pitch and yaw range widened to ±90°" },
      { type: "improved", text: "Generic Android device frames flex to match the dropped screenshot's aspect" },
      { type: "improved", text: "Refactored oversized views and centralized logging for better stability" },
    ],
  },
  {
    version: "2.4",
    date: "May 1, 2026",
    title: "Spanish UI, Showcase Export, and Pro Tier",
    changes: [
      { type: "added", text: "Spanish in-app localization with a language picker in Settings" },
      { type: "added", text: "38 additional language presets in the locale catalog, with unified flags and presets" },
      { type: "added", text: "Showcase export sheet with configurable aspect presets and per-row previews" },
      { type: "added", text: "Settings backup action — one-click zip of all app data" },
      { type: "added", text: "Pro tier with an Upgrade to Pro entry point in the toolbar for free users" },
      { type: "added", text: "iOS Simulator capture from the device shape context menu" },
      { type: "added", text: "Remove Background action on the image shape context menu" },
      { type: "added", text: "Show in Finder option in the project menu" },
      { type: "added", text: "Weight and italic controls for imported custom fonts, with auto-import of family siblings" },
      { type: "added", text: "Notifications when exports and App Store Connect uploads complete" },
      { type: "added", text: "App Store Connect demo mode for App Review" },
      { type: "improved", text: "Showcase export sheet UX overhaul" },
      { type: "improved", text: "App Store Connect setup flow with Clear Credentials moved into the API Key section" },
      { type: "improved", text: "Refreshed Indigo and Amethyst templates" },
      { type: "improved", text: "Native NSAlert for project rename and duplicate, prefilled with the current name" },
      { type: "improved", text: "SVG insertion scales up to a minimum dimension; Restore Aspect Ratio is available for every SVG" },
      { type: "improved", text: "Device shape image actions grouped under a single Image submenu" },
      { type: "improved", text: "Translation table scrolling polish" },
      { type: "fixed", text: "Screenshot now bleeds past the frame aperture to eliminate the halo seam" },
      { type: "fixed", text: "Template artifacts no longer carry over when instantiating from a template" },
      { type: "fixed", text: "Project rename text field caret no longer jumps" },
      { type: "fixed", text: "Main window reopens reliably when creating a project; app quits on last window close" },
      { type: "fixed", text: "Hardened App Store Connect upload by safely decoding legacy fields" },
    ],
  },
  {
    version: "2.3",
    date: "April 17, 2026",
    title: "Upload to App Store Connect",
    changes: [
      { type: "added", text: "One-click upload of rendered screenshots straight to App Store Connect via the official API" },
      { type: "added", text: "Auto-detected display types from row size, with override support for iPhone, iPad, and Mac" },
      { type: "added", text: "Locale matching between project locales and App Store version localizations" },
      { type: "added", text: "Preflight validation — flags oversized images, missing locales, version lock states, and platform conflicts before anything is uploaded" },
      { type: "added", text: "Metadata editing step in the upload wizard — adjust App Store copy before pushing" },
      { type: "added", text: "Per-project memory of the selected App Store Connect app and version" },
      { type: "added", text: "API key management: Issuer ID, Key ID, and .p8 stored securely in the macOS Keychain" },
    ],
  },
  {
    version: "2.2",
    date: "April 15, 2026",
    title: "Smarter Batch Import & Template Cleanup",
    changes: [
      { type: "added", text: "Reset All Images action — clear every device screenshot in a project in one go" },
      { type: "improved", text: "Batch import now fits images to the closest matching row and skips duplicates" },
      { type: "improved", text: "Saved templates only include the fonts they actually use; preview assets now render at 1x for smaller project files" },
      { type: "fixed", text: "Refreshed Sports template rendering and background fidelity" },
    ],
  },
  {
    version: "2.1",
    date: "March 31, 2026",
    title: "Rich Text, Per-Locale Export, New Templates",
    changes: [
      { type: "added", text: "Rich text editing for text shapes with per-character styling (weight, color, size)" },
      { type: "added", text: "Per-locale export menu — export any single locale without running the full batch" },
      { type: "added", text: "\"Duplicate to All Screenshots\" context action; renamed \"Clip to Screenshot\" → \"Clip to Frame\"" },
      { type: "added", text: "Directional duplicate (⌥-drag with arrow direction) and flag emojis in locale labels" },
      { type: "added", text: "Apple Watch Ultra 3 device frames and Abstract Pixel 9 template" },
      { type: "added", text: "Colorful, Forest, and Sports project templates with release metadata" },
      { type: "improved", text: "Rendered template previews in the New Project window for faster picking" },
      { type: "fixed", text: "Arrow keys no longer hijack cursor navigation inside text fields" },
      { type: "fixed", text: "New shapes no longer land off-screen after deleting templates" },
    ],
  },
  {
    version: "2.0",
    date: "March 10, 2026",
    title: "Initial Release — Screenshot Bro on the Mac App Store",
    changes: [
      { type: "added", text: "Multi-template editing — change a shape once, see it across every screenshot in the row" },
      { type: "added", text: "Device frames for iPhone 17 series, iPad Pro 11\" & 13\", MacBook, iMac, and Android phones & tablets" },
      { type: "added", text: "Background editor with solid colors, linear/radial/angular gradients, and image fill/fit/stretch/tile modes — backgrounds can span across templates" },
      { type: "added", text: "Shape tools: rectangles, circles, stars, text, images, SVGs, and device frames with full transform controls" },
      { type: "added", text: "Smart alignment with snap guides, Shift-nudge for 10px jumps, Option-drag to clone" },
      { type: "added", text: "30 language localization with per-shape text, position, and image overrides; auto-translate for missing copy" },
      { type: "added", text: "Batch screenshot import — drag multiple shots in and they auto-wrap in device frames" },
      { type: "added", text: "Custom font import (.ttf, .otf, .ttc) with per-project registration" },
      { type: "added", text: "Opt-in iCloud Drive sync with tombstone-aware conflict resolution across Macs" },
      { type: "added", text: "PNG & JPEG export at 1x, 2x, and 3x into folders organized by locale and row" },
      { type: "added", text: "Keyboard shortcuts for nudge, duplicate, cut/copy/paste, z-order, zoom, and locale cycling" },
    ],
  },
];

const TYPE_STYLES = {
  added: { label: "New", bg: "bg-mint/10", text: "text-mint" },
  improved: { label: "Improved", bg: "bg-accent/10", text: "text-accent-light" },
  fixed: { label: "Fixed", bg: "bg-warm/10", text: "text-warm" },
};

export default function Changelog() {
  const { locale } = useLoaderData<typeof loader>();
  const titles: Record<LocaleCode, { eyebrow: string; title: string; subtitle: string }> = {
    en: {
      eyebrow: "Changelog",
      title: "What's new in Screenshot Bro",
      subtitle: "New features, improvements, and bug fixes shipped with each release.",
    },
    es: {
      eyebrow: "Historial de versiones",
      title: "Novedades en Screenshot Bro",
      subtitle: "Nuevas funciones, mejoras y correcciones incluidas en cada versión.",
    },
    zh: {
      eyebrow: "更新日志",
      title: "Screenshot Bro 最新动态",
      subtitle: "每个版本中发布的全新功能、性能提升与问题修复。",
    },
    ja: {
      eyebrow: "更新履歴",
      title: "Screenshot Bro の新機能と改善点",
      subtitle: "各リリースで追加された新機能、使いやすさの向上、バグ修正の一覧です。",
    },
    de: {
      eyebrow: "Versionsverlauf",
      title: "Neuigkeiten in Screenshot Bro",
      subtitle: "Neue Funktionen, Optimierungen und Fehlerbehebungen jedes Updates.",
    },
    fr: {
      eyebrow: "Journal des modifications",
      title: "Quoi de neuf dans Screenshot Bro",
      subtitle: "Nouvelles fonctionnalités, améliorations et corrections apportées à chaque version.",
    },
    pt: {
      eyebrow: "Histórico de lançamentos",
      title: "Novidades no Screenshot Bro",
      subtitle: "Novos recursos, melhorias de desempenho e correções a cada versão.",
    },
    it: {
      eyebrow: "Registro delle modifiche",
      title: "Novità in Screenshot Bro",
      subtitle: "Nuove funzioni, miglioramenti e correzioni introdotte con ogni aggiornamento.",
    },
    ko: {
      eyebrow: "업데이트 로그",
      title: "Screenshot Bro 최신 변경 사항",
      subtitle: "각 버전별로 추가된 새로운 기능, 성능 개선 및 버그 수정 내역입니다.",
    },
    ar: {
      eyebrow: "سجل التغييرات",
      title: "ما الجديد في Screenshot Bro",
      subtitle: "الميزات والتحسينات وإصلاحات الأخطاء المضمنة في كل إصدار.",
    },
    hi: {
      eyebrow: "परिवर्तन लॉग",
      title: "Screenshot Bro में क्या नया है",
      subtitle: "प्रत्येक रिलीज़ के साथ जोड़ी गई नई सुविधाएँ, सुधार और बग समाधान।",
    },
    uk: {
      eyebrow: "Історія змін",
      title: "Що нового в Screenshot Bro",
      subtitle: "Нові функції, покращення та виправлення помилок у кожному релізі.",
    },
    pl: {
      eyebrow: "Historia zmian",
      title: "Co nowego w Screenshot Bro",
      subtitle: "Nowe funkcje, ulepszenia i poprawki błędów w każdym wydaniu.",
    },
    tr: {
      eyebrow: "Değişiklik Günlüğü",
      title: "Screenshot Bro'daki Yenilikler",
      subtitle: "Her sürümle birlikte sunulan yeni özellikler, iyileştirmeler ve hata düzeltmeleri.",
    },
    nl: {
      eyebrow: "Changelog",
      title: "Wat is er nieuw in Screenshot Bro",
      subtitle: "Nieuwe functies, verbeteringen en bugfixes die bij elke release zijn uitgebracht.",
    },
    id: {
      eyebrow: "Log Perubahan",
      title: "Apa yang baru di Screenshot Bro",
      subtitle: "Fitur baru, peningkatan, dan perbaikan bug yang dirilis di setiap versi.",
    },
    vi: {
      eyebrow: "Nhật ký thay đổi",
      title: "Có gì mới trong Screenshot Bro",
      subtitle: "Các tính năng mới, cải tiến và sửa lỗi được cập nhật trong từng bản phát hành.",
    },
    th: {
      eyebrow: "บันทึกการเปลี่ยนแปลง",
      title: "มีอะไรใหม่ใน Screenshot Bro",
      subtitle: "คุณสมบัติใหม่ การปรับปรุง และการแก้ไขข้อผิดพลาดในแต่ละรุ่น",
    },
    sv: {
      eyebrow: "Ändringslogg",
      title: "Vad är nytt i Screenshot Bro",
      subtitle: "Nya funktioner, förbättringar och buggfixar som släpps med varje version.",
    },
    da: {
      eyebrow: "Ændringslog",
      title: "Hvad er nyt i Screenshot Bro",
      subtitle: "Nye funktioner, forbedringer og fejlrettelser udgivet med hver version.",
    },
    fi: {
      eyebrow: "Muutosloki",
      title: "Mitä uutta Screenshot Brossa",
      subtitle: "Uudet ominaisuudet, parannukset ja virheenkorjaukset jokaisessa julkaisussa.",
    },
    no: {
      eyebrow: "Endringslogg",
      title: "Hva er nytt i Screenshot Bro",
      subtitle: "Nye funksjoner, forbedringer og feilrettinger utgitt med hver versjon.",
    },
    cs: {
      eyebrow: "Seznam změn",
      title: "Co je nového ve Screenshot Bro",
      subtitle: "Nové funkce, vylepšení a opravy chyb vydané s každou verzí.",
    },
    ro: {
      eyebrow: "Istoric versiuni",
      title: "Ce este nou în Screenshot Bro",
      subtitle: "Funcții noi, îmbunătățiri și remedieri de erori incluse în fiecare versiune.",
    },
    ms: {
      eyebrow: "Log Perubahan",
      title: "Apa yang baharu dalam Screenshot Bro",
      subtitle: "Ciri baharu, penambahbaikan dan pembaikan pepijat yang dikeluarkan dengan setiap versi.",
    },
  };

  const copy = titles[locale] || titles.en;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: copy.eyebrow, path: localeHref(locale, "/changelog") },
  ]);

  return (
    <ContentLayout locale={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />
      <div className="max-w-3xl mx-auto">
        <div className="mb-16">
          <p className="text-xs uppercase tracking-[0.25em] text-accent-light font-mono mb-3">
            {copy.eyebrow}
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-ink tracking-tight">
            {copy.title}
          </h1>
          <p className="mt-4 text-base text-ink/55 leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        <div lang="en" dir="ltr" className="space-y-12">
          {CHANGELOG.map((entry, index) => {
            const latest = index === 0;
            const body = (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-sm font-medium text-accent-light">
                    v{entry.version}
                  </span>
                  <span className="text-sm text-ink/60">{entry.date}</span>
                </div>

                <h2 className="font-display font-bold text-xl text-ink mb-4">
                  {entry.title}
                </h2>

                <ul className="space-y-3">
                  {entry.changes.map((change) => {
                    const style = TYPE_STYLES[change.type];
                    return (
                      <li key={change.text} className="flex items-start gap-3">
                        <span
                          className={`shrink-0 mt-0.5 px-2 py-0.5 rounded text-[11px] font-medium ${style.bg} ${style.text}`}
                        >
                          {style.label}
                        </span>
                        <span className="text-sm text-ink/[0.66] leading-relaxed">
                          {withPeriod(change.text)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </>
            );
            return (
              <article
                key={entry.version}
                className="relative pl-8 border-l border-border"
              >
                <div
                  className={`absolute left-0 top-0 -translate-x-1/2 w-3 h-3 rounded-full bg-accent border-2 border-surface ${latest ? "ring-4 ring-accent/20" : ""}`}
                />
                {latest ? (
                  <Panel tone="accent" className="-mt-2">
                    {body}
                  </Panel>
                ) : (
                  body
                )}
              </article>
            );
          })}
        </div>
      </div>
    </ContentLayout>
  );
}
