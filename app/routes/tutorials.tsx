import type { Route } from "./+types/tutorials";
import { ContentLayout } from "~/components/ContentLayout";
import { VideoCard } from "~/components/VideoCard";
import { buildBreadcrumbJsonLd, mergeMeta, socialImageMeta } from "~/config/meta";
import { SITE_NAME, SITE_URL } from "~/config/site";
import {
  VIDEO_TUTORIALS,
  youtubeEmbedUrl,
  youtubeThumbnail,
  youtubeWatchUrl,
} from "~/config/tutorials";
import { isLocaleCode, localizedPath, type LocaleCode } from "~/config/localization";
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
    en: `Tutorials — ${SITE_NAME}`,
    es: `Tutoriales — ${SITE_NAME}`,
    zh: `视频与实战教程 — ${SITE_NAME}`,
    ja: `チュートリアル・使い方 — ${SITE_NAME}`,
    de: `Tutorials & Anleitungen — ${SITE_NAME}`,
    fr: `Tutoriels & Guides — ${SITE_NAME}`,
    pt: `Tutoriais & Guias — ${SITE_NAME}`,
    it: `Tutorial e Guide pratiche — ${SITE_NAME}`,
    ko: `튜토리얼 및 사용 가이드 — ${SITE_NAME}`,
    ar: `الدروس والشروحات — ${SITE_NAME}`,
    hi: `ट्यूटोरियल और गाइड — ${SITE_NAME}`,
    uk: `Посібники — ${SITE_NAME}`,
    pl: `Poradniki — ${SITE_NAME}`,
    tr: `Rehberler — ${SITE_NAME}`,
    nl: `Handleidingen — ${SITE_NAME}`,
    id: `Tutorial — ${SITE_NAME}`,
    vi: `Hướng dẫn — ${SITE_NAME}`,
    th: `คู่มือการใช้งาน — ${SITE_NAME}`,
    sv: `Guider — ${SITE_NAME}`,
    da: `Vejledninger — ${SITE_NAME}`,
    fi: `Oppaat — ${SITE_NAME}`,
    no: `Veiledninger — ${SITE_NAME}`,
    cs: `Návody — ${SITE_NAME}`,
    ro: `Ghiduri — ${SITE_NAME}`,
    ms: `Tutorial — ${SITE_NAME}`,
  };

  const descriptions: Record<LocaleCode, string> = {
    en: `Learn ${SITE_NAME} with a step-by-step written guide and short videos — create projects, frame devices, localize, and export store screenshots.`,
    es: `Aprende a usar ${SITE_NAME} con guías paso a paso y vídeos: crea proyectos, añade marcos, localiza y exporta capturas.`,
    zh: `通过图文指南与短视频快速掌握 ${SITE_NAME}：新建项目、设置机型框架、多语言翻译及批量导出。`,
    ja: `${SITE_NAME}の使い方ガイドと動画解説。プロジェクト作成からデバイス配置、多言語化、一括書き出しまでを網羅。`,
    de: `Lernen Sie ${SITE_NAME} mit Anleitungen und Videos: Projekte erstellen, Geräterahmen hinzufügen, Texte lokalisieren und Store-Screenshots exportieren.`,
    fr: `Apprenez à utiliser ${SITE_NAME} : créez des projets, ajoutez des cadres, traduisez les textes et exportez vos captures avec nos guides et vidéos.`,
    pt: `Aprenda a usar o ${SITE_NAME} com guias e vídeos: crie projetos, adicione molduras, traduza textos e exporte capturas para as lojas de aplicativos.`,
    it: `Impara a usare ${SITE_NAME} con guide e video: crea progetti, aggiungi cornici, traduci i testi ed esporta screenshot per gli store di app.`,
    ko: `단계별 가이드와 동영상으로 ${SITE_NAME} 마스터하기: 프로젝트 생성부터 디바이스 프레임, 다국어 번역, 스토어 업로드까지.`,
    ar: `تعلم استخدام ${SITE_NAME} عبر أدلة وفيديوهات توضح إنشاء المشاريع وإضافة إطارات الأجهزة وترجمة النصوص وتصدير لقطات الشاشة لمتاجر التطبيقات.`,
    hi: `${SITE_NAME} की गाइड और वीडियो से प्रोजेक्ट बनाना, डिवाइस फ्रेम जोड़ना, टेक्स्ट का अनुवाद करना और ऐप स्टोर के लिए स्क्रीनशॉट एक्सपोर्ट करना सीखें।`,
    uk: `Вивчайте ${SITE_NAME} за посібником і короткими відео: створюйте проєкти, додавайте рамки, локалізуйте й експортуйте скриншоти для магазинів.`,
    pl: `Poznaj ${SITE_NAME} z przewodnikiem i filmami: twórz projekty, dodawaj ramki urządzeń, lokalizuj i eksportuj zrzuty ekranu do sklepów.`,
    tr: `Rehber ve kısa videolarla ${SITE_NAME} öğrenin: proje oluşturun, cihaz çerçevesi ekleyin, yerelleştirin ve ekran görüntülerini dışa aktarın.`,
    nl: `Leer ${SITE_NAME} kennen met een stapsgewijze gids en korte video's — maak projecten, voeg kaders toe, lokaliseer en exporteer screenshots.`,
    id: `Pelajari ${SITE_NAME} dengan panduan langkah demi langkah dan video singkat — buat proyek, bingkai perangkat, lokalkan, dan ekspor tangkapan layar toko.`,
    vi: `Tìm hiểu cách sử dụng ${SITE_NAME} với hướng dẫn từng bước và video ngắn — tạo dự án, tạo khung thiết bị, bản địa hóa và xuất ảnh chụp màn hình.`,
    th: `เรียนรู้การใช้งาน ${SITE_NAME} ด้วยคู่มือทีละขั้นตอนและวิดีโอสั้น — สร้างโปรเจกต์ ใส่กรอบอุปกรณ์ แปลภาษา และส่งออกภาพหน้าจอ`,
    sv: `Lär dig ${SITE_NAME} med en steg-för-steg-guide och korta videor — skapa projekt, rama in enheter, lokalisera och exportera skärmdumpar.`,
    da: `Lær ${SITE_NAME} at kende med en trin-for-trin guide og korte videoer — opret projekter, tilføj enhedsrammer, lokaliser og eksportér butiksskærmbilleder.`,
    fi: `Opi ${SITE_NAME} vaiheittaisen oppaan ja videoiden avulla: luo projekteja, lisää laitekehykset, lokalisoi ja vie kuvakaappaukset kauppoihin.`,
    no: `Lær ${SITE_NAME} med en trinnvis veiledning og korte videoer — lag prosjekter, ram inn enheter, lokaliser og eksporter butikkskjermbilder.`,
    cs: `Naučte se pracovat s ${SITE_NAME} pomocí podrobného návodu a krátkých videí — vytvářejte projekty, přidávejte rámečky, lokalizujte a exportujte snímky.`,
    ro: `Învață să folosești ${SITE_NAME} cu un ghid pas cu pas și videoclipuri scurte — creează proiecte, adaugă rame, localizează și exportă capturi de ecran.`,
    ms: `Pelajari ${SITE_NAME} melalui panduan dan video: cipta projek, tambah bingkai peranti, setempatkan dan eksport tangkapan skrin untuk gedung.`,
  };

  const title = titles[locale] || titles.en;
  const description = descriptions[locale] || descriptions.en;
  const pageUrl = `${SITE_URL}${localizedPath(locale, "/tutorials")}`;

  return mergeMeta(matches, [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: pageUrl },
    ...socialImageMeta("tutorials", title),
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ]);
};

function GuideCard({ locale }: { locale: LocaleCode }) {
  const guidePath = localeHref(locale, "/tutorials/how-to-use-screenshot-bro");
  const copy = getTutorialsCopy(locale);

  return (
    <a
      href={guidePath}
      className="soft-panel group block rounded-3xl p-8 transition-all hover:-translate-y-0.5 hover:border-ink/20"
    >
      <p className="text-xs uppercase tracking-[0.25em] text-accent-light font-mono">
        {copy.guideEyebrow}
      </p>
      <h2 className="mt-3 font-display font-bold text-2xl text-ink leading-snug">
        {copy.guideTitle}
      </h2>
      <p className="mt-3 text-sm text-ink/55 leading-relaxed max-w-2xl">
        {copy.guideDesc}
      </p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink/85 group-hover:text-ink transition-colors">
        {copy.guideCta}
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </span>
    </a>
  );
}

export default function Tutorials() {
  const { locale } = useLoaderData<typeof loader>();
  const copy = getTutorialsCopy(locale);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: copy.eyebrow, path: localizedPath(locale, "/tutorials") },
  ]);

  const videoListJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: VIDEO_TUTORIALS.map((video, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "VideoObject",
        name: video.title,
        description: video.description,
        thumbnailUrl: youtubeThumbnail(video.youtubeId),
        uploadDate: video.uploadDate,
        duration: video.duration,
        contentUrl: youtubeWatchUrl(video.youtubeId),
        embedUrl: youtubeEmbedUrl(video.youtubeId),
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
        },
      },
    })),
  });

  return (
    <ContentLayout locale={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: videoListJsonLd }}
      />
      <div className="max-w-5xl mx-auto">
        <header className="max-w-3xl mb-14">
          <p className="text-xs uppercase tracking-[0.25em] text-accent-light font-mono mb-3">
            {copy.eyebrow}
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-ink tracking-tight">
            {copy.heading}
          </h1>
          <p className="mt-4 text-base text-ink/55 leading-relaxed">
            {copy.subheading}
          </p>
        </header>

        <GuideCard locale={locale} />

        <h2 className="mt-16 mb-8 font-display font-bold text-2xl text-ink">
          {copy.videosHeading}
        </h2>
        <div className="grid gap-8 sm:grid-cols-2">
          {VIDEO_TUTORIALS.map((video) => (
            <VideoCard key={video.youtubeId} video={video} headingLevel="h3" />
          ))}
        </div>
      </div>
    </ContentLayout>
  );
}

function getTutorialsCopy(locale: LocaleCode) {
  switch (locale) {
    case "es":
      return {
        eyebrow: "Tutoriales",
        heading: "Tutoriales",
        subheading: `Guía paso a paso y vídeos para diseñar y publicar capturas para App Store y Google Play con ${SITE_NAME}.`,
        guideEyebrow: "Guía completa",
        guideTitle: `Cómo usar ${SITE_NAME}`,
        guideDesc: "Todo el flujo de trabajo en diez pasos con capturas reales de la aplicación: desde tu primer proyecto hasta la subida a App Store Connect y Google Play.",
        guideCta: "Leer la guía",
        videosHeading: "Vídeos",
      };
    case "zh":
      return {
        eyebrow: "教程",
        heading: "教程与实战指南",
        subheading: `通过图文操作与短视频演示，学习如何使用 ${SITE_NAME} 快速设计并发布 App Store 与 Google Play 截图。`,
        guideEyebrow: "图文教程",
        guideTitle: `如何高效使用 ${SITE_NAME}`,
        guideDesc: "10 步掌握全套制作流程，每步配有高清操作截图——从创建项目、设置机型框架到多语言批量导出与一键上传。",
        guideCta: "阅读完整教程",
        videosHeading: "视频演示",
      };
    case "ja":
      return {
        eyebrow: "チュートリアル",
        heading: "チュートリアル",
        subheading: `${SITE_NAME} を使ってApp StoreとGoogle Play向けのスクリーンショットを作成・公開するための解説です。`,
        guideEyebrow: "ステップ解説",
        guideTitle: `${SITE_NAME} の使い方`,
        guideDesc: "新規プロジェクトの作成から端末フレーム設定、テキスト入力、多言語展開、ストア申請用書き出しまでを10ステップで網羅。",
        guideCta: "ガイドを読む",
        videosHeading: "動画チュートリアル",
      };
    case "de":
      return {
        eyebrow: "Tutorials",
        heading: "Tutorials",
        subheading: `Schritt-für-Schritt-Anleitungen und Videos zur Erstellung und Veröffentlichung von App Store Screenshots mit ${SITE_NAME}.`,
        guideEyebrow: "Schriftliche Anleitung",
        guideTitle: `So verwenden Sie ${SITE_NAME}`,
        guideDesc: "Der gesamte Ablauf in 10 Schritten: Von der Projekterstellung über Geräterahmen und Übersetzungen bis zum Export.",
        guideCta: "Anleitung lesen",
        videosHeading: "Videos",
      };
    case "fr":
      return {
        eyebrow: "Tutoriels",
        heading: "Tutoriels",
        subheading: `Guide pas à pas et courtes vidéos pour concevoir et exporter vos captures d'écran avec ${SITE_NAME}.`,
        guideEyebrow: "Guide écrit",
        guideTitle: `Comment utiliser ${SITE_NAME}`,
        guideDesc: "L'ensemble du flux en dix étapes illustrées : du premier projet à l'export final pour App Store Connect et Google Play.",
        guideCta: "Lire le guide",
        videosHeading: "Vidéos",
      };
    case "pt":
      return {
        eyebrow: "Tutoriais",
        heading: "Tutoriais",
        subheading: `Guia prático e vídeos para criar e enviar capturas de tela para a App Store e Google Play com ${SITE_NAME}.`,
        guideEyebrow: "Guia completo",
        guideTitle: `Como usar o ${SITE_NAME}`,
        guideDesc: "O fluxo de trabalho completo em 10 passos: do primeiro projeto até o envio final das capturas.",
        guideCta: "Ler o guia",
        videosHeading: "Vídeos",
      };
    case "it":
      return {
        eyebrow: "Tutorial",
        heading: "Tutorial",
        subheading: `Guide pratiche e video per progettare e pubblicare screenshot per App Store e Google Play con ${SITE_NAME}.`,
        guideEyebrow: "Guida dettagliata",
        guideTitle: `Come usare ${SITE_NAME}`,
        guideDesc: "L'intero flusso di lavoro in 10 passaggi con screenshot dell'app: dalla creazione del progetto all'esportazione.",
        guideCta: "Leggi la guida",
        videosHeading: "Video",
      };
    case "ko":
      return {
        eyebrow: "튜토리얼",
        heading: "튜토리얼",
        subheading: `${SITE_NAME}을 사용하여 App Store 및 Google Play용 스크린샷을 디자인하고 출시하는 방법.`,
        guideEyebrow: "상세 가이드",
        guideTitle: `${SITE_NAME} 사용 방법`,
        guideDesc: "첫 프로젝트 생성부터 디바이스 프레임, 다국어 번역, 스토어 업로드까지 10단계로 정리된 완전 가이드.",
        guideCta: "가이드 읽기",
        videosHeading: "비디오 튜토리얼",
      };
    case "ar":
      return {
        eyebrow: "الدروس",
        heading: "الدروس والشروحات",
        subheading: `دليل خطوة بخطوة وفيديوهات قصيرة توضح كيفية تصميم ورفع لقطات الشاشة عبر ${SITE_NAME}.`,
        guideEyebrow: "دليل إرشادي",
        guideTitle: `كيفية استخدام ${SITE_NAME}`,
        guideDesc: "خطوات العمل الكاملة في عشر خطوات مصورة: من المشروع الأول حتى التصدير والرفع النهائي للمتجر.",
        guideCta: "اقرأ الدليل",
        videosHeading: "الفيديوهات",
      };
    case "hi":
      return {
        eyebrow: "ट्यूटोरियल",
        heading: "ट्यूटोरियल",
        subheading: `${SITE_NAME} के साथ App Store और Google Play स्क्रीनशॉट डिज़ाइन और शिप करने की पूरी गाइड।`,
        guideEyebrow: "लिखित गाइड",
        guideTitle: `${SITE_NAME} का उपयोग कैसे करें`,
        guideDesc: "दस चरणों में पूरी कार्यप्रणाली: पहले प्रोजेक्ट से लेकर डिवाइस फ़्रेम, अनुवाद और स्टोर अपलोड तक。",
        guideCta: "गाइड पढ़ें",
        videosHeading: "वीडियो",
      };
    case "uk":
      return {
        eyebrow: "Посібники",
        heading: "Посібники",
        subheading: `Покроковий посібник і короткі відео про те, як створювати та публікувати скриншоти для App Store і Google Play за допомогою ${SITE_NAME}.`,
        guideEyebrow: "Повний посібник",
        guideTitle: `Як користуватися ${SITE_NAME}`,
        guideDesc: "Весь робочий процес у десяти кроках із реальними скриншотами програми: від першого проекту до завантаження в App Store Connect і Google Play.",
        guideCta: "Читати посібник",
        videosHeading: "Відео",
      };
    case "pl":
      return {
        eyebrow: "Poradniki",
        heading: "Poradniki",
        subheading: `Przewodnik krok po kroku i filmy wideo pokazujące, jak projektować i publikować zrzuty ekranu dla App Store i Google Play za pomocą ${SITE_NAME}.`,
        guideEyebrow: "Kompletny przewodnik",
        guideTitle: `Jak korzystać z ${SITE_NAME}`,
        guideDesc: "Cały przepływ pracy w dziesięciu krokach z rzeczywistymi zrzutami ekranu z aplikacji: od pierwszego projektu po przesyłanie do App Store Connect i Google Play.",
        guideCta: "Przeczytaj przewodnik",
        videosHeading: "Wideo",
      };
    case "tr":
      return {
        eyebrow: "Rehberler",
        heading: "Rehberler",
        subheading: `${SITE_NAME} ile App Store ve Google Play ekran görüntüleri tasarlamak ve yayınlamak için adım adım rehber ve kısa videolar.`,
        guideEyebrow: "Detaylı Rehber",
        guideTitle: `${SITE_NAME} Nasıl Kullanılır`,
        guideDesc: "On adımda tüm iş akışı: İlk projenizden cihaz çerçevelerine, başlıklardan çok dilli yerelleştirmeye ve mağaza yüklemesine kadar.",
        guideCta: "Rehberi oku",
        videosHeading: "Videolar",
      };
    case "nl":
      return {
        eyebrow: "Handleidingen",
        heading: "Handleidingen",
        subheading: `Een stapsgewijze handleiding en korte video's waarin wordt getoond hoe u App Store- en Google Play-screenshots ontwerpt en publiceert met ${SITE_NAME}.`,
        guideEyebrow: "Uitgebreide gids",
        guideTitle: `Hoe u ${SITE_NAME} gebruikt`,
        guideDesc: "De volledige workflow in tien stappen met screenshots: van uw eerste project tot het uploaden naar App Store Connect of Google Play.",
        guideCta: "Lees de gids",
        videosHeading: "Video's",
      };
    case "id":
      return {
        eyebrow: "Tutorial",
        heading: "Tutorial",
        subheading: `Panduan tertulis dan video singkat yang menunjukkan cara mendesain dan merilis tangkapan layar App Store dan Google Play dengan ${SITE_NAME}.`,
        guideEyebrow: "Panduan tertulis",
        guideTitle: `Cara menggunakan ${SITE_NAME}`,
        guideDesc: "Seluruh alur kerja dalam sepuluh langkah dengan tangkapan layar aplikasi di setiap langkahnya: dari proyek pertama hingga ekspor ke toko.",
        guideCta: "Baca panduan",
        videosHeading: "Video",
      };
    case "vi":
      return {
        eyebrow: "Hướng dẫn",
        heading: "Hướng dẫn",
        subheading: `Hướng dẫn chi tiết và video ngắn chỉ ra cách thiết kế và xuất ảnh chụp màn hình App Store và Google Play với ${SITE_NAME}.`,
        guideEyebrow: "Hướng dẫn chi tiết",
        guideTitle: `Cách sử dụng ${SITE_NAME}`,
        guideDesc: "Toàn bộ quy trình trong 10 bước với ảnh chụp màn hình ứng dụng: từ dự án đầu tiên đến khi tải lên App Store Connect hoặc Google Play.",
        guideCta: "Đọc hướng dẫn",
        videosHeading: "Video",
      };
    case "th":
      return {
        eyebrow: "คู่มือ",
        heading: "คู่มือการใช้งาน",
        subheading: `คำแนะนำทีละขั้นตอนและวิดีโอสั้นเพื่อแสดงวิธีออกแบบและเผยแพร่ภาพหน้าจอ App Store และ Google Play ด้วย ${SITE_NAME}`,
        guideEyebrow: "คู่มือฉบับเต็ม",
        guideTitle: `วิธีใช้งาน ${SITE_NAME}`,
        guideDesc: "กระบวนการทำงานทั้งหมดใน 10 ขั้นตอน: ตั้งแต่โปรเจกต์แรก กรอบอุปกรณ์ ข้อความ การแปลภาษา ไปจนถึงการส่งออกสำหรับสโตร์",
        guideCta: "อ่านคู่มือ",
        videosHeading: "วิดีโอ",
      };
    case "sv":
      return {
        eyebrow: "Guider",
        heading: "Guider",
        subheading: `En steg-för-steg-guide och korta videor som visar hur du designar och publicerar skärmdumpar för App Store och Google Play med ${SITE_NAME}.`,
        guideEyebrow: "Skriftlig guide",
        guideTitle: `Hur du använder ${SITE_NAME}`,
        guideDesc: "Hela arbetsflödet i tio steg: från ditt första projekt till enhetsramar, rubriker, lokalisering och färdig export till butikerna.",
        guideCta: "Läs guiden",
        videosHeading: "Videor",
      };
    case "da":
      return {
        eyebrow: "Vejledninger",
        heading: "Vejledninger",
        subheading: `En trin-for-trin guide og korte videoer, der viser, hvordan du designer og udgiver App Store- og Google Play-skærmbilleder med ${SITE_NAME}.`,
        guideEyebrow: "Skriftlig guide",
        guideTitle: `Sådan bruger du ${SITE_NAME}`,
        guideDesc: "Hele arbejdsgangen i ti trin: fra dit første projekt til enhedsrammer, overskrifter, lokalisering og færdig eksport til butikkerne.",
        guideCta: "Læs vejledningen",
        videosHeading: "Videoer",
      };
    case "fi":
      return {
        eyebrow: "Oppaat",
        heading: "Oppaat",
        subheading: `Vaiheittainen opas ja lyhyet videot, jotka näyttävät miten suunnittelet ja julkaiset App Store- ja Google Play -kuvakaappauksia ${SITE_NAME}llä.`,
        guideEyebrow: "Kirjallinen opas",
        guideTitle: `Miten ${SITE_NAME}ä käytetään`,
        guideDesc: "Koko työnkulku kymmenessä vaiheessa: ensimmäisestä projektista laitekehyksiin, otsikoihin, lokalisointiin ja valmiiseen vientiin kauppoihin.",
        guideCta: "Lue opas",
        videosHeading: "Videot",
      };
    case "no":
      return {
        eyebrow: "Veiledninger",
        heading: "Veiledninger",
        subheading: `En trinnvis veiledning og korte videoer som viser hvordan du designer og publiserer skjermbilder for App Store og Google Play med ${SITE_NAME}.`,
        guideEyebrow: "Skriftlig veiledning",
        guideTitle: `Slik bruker du ${SITE_NAME}`,
        guideDesc: "Hele arbeidsflyten i ti trinn: fra ditt første prosjekt til enhetsrammer, overskrifter, lokalisering og ferdig eksport til butikkene.",
        guideCta: "Les veiledningen",
        videosHeading: "Videoer",
      };
    case "cs":
      return {
        eyebrow: "Návody",
        heading: "Návody",
        subheading: `Podrobný průvodce a krátká videa ukazující, jak navrhovat a publikovat snímky pro App Store a Google Play pomocí ${SITE_NAME}.`,
        guideEyebrow: "Písemný průvodce",
        guideTitle: `Jak používat ${SITE_NAME}`,
        guideDesc: "Celý pracovní postup v deseti krocích: od vašeho prvního projektu přes rámečky zařízení, titulky, lokalizaci až po hotový export pro obchody.",
        guideCta: "Přečíst průvodce",
        videosHeading: "Videa",
      };
    case "ro":
      return {
        eyebrow: "Ghiduri",
        heading: "Ghiduri",
        subheading: `Un ghid pas cu pas și videoclipuri scurte care arată cum să proiectezi și să publici capturi de ecran pentru App Store și Google Play cu ${SITE_NAME}.`,
        guideEyebrow: "Ghid scris",
        guideTitle: `Cum se utilizează ${SITE_NAME}`,
        guideDesc: "Întregul flux de lucru în zece pași: de la primul proiect până la rame de dispozitive, titluri, localizare și exportul final pentru magazine.",
        guideCta: "Citește ghidul",
        videosHeading: "Videoclipuri",
      };
    case "ms":
      return {
        eyebrow: "Tutorial",
        heading: "Tutorial",
        subheading: `Panduan bertulis dan video pendek yang menunjukkan cara mereka bentuk dan menerbitkan tangkapan skrin App Store dan Google Play dengan ${SITE_NAME}.`,
        guideEyebrow: "Panduan bertulis",
        guideTitle: `Cara menggunakan ${SITE_NAME}`,
        guideDesc: "Seluruh aliran kerja dalam sepuluh langkah: daripada projek pertama hingga bingkai peranti, tajuk, penyetempatan dan eksport siap ke gedung.",
        guideCta: "Baca panduan",
        videosHeading: "Video",
      };
    default:
      return {
        eyebrow: "Tutorials",
        heading: "Tutorials",
        subheading: `A written walkthrough and short videos showing how to design and ship App Store and Google Play screenshots with ${SITE_NAME}.`,
        guideEyebrow: "Written guide",
        guideTitle: `How to use ${SITE_NAME}`,
        guideDesc: "The whole workflow in ten steps, with a screenshot of the app at each one — from your first project through device frames, headlines, backgrounds and languages, to a finished set uploaded to App Store Connect or Google Play. About 20 minutes.",
        guideCta: "Read the guide",
        videosHeading: "Videos",
      };
  }
}

