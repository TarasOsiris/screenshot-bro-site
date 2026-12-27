import type { Route } from "./+types/privacy";
import { SITE_NAME, SITE_URL, WEB_PURCHASE_EMAIL } from "~/config/site";
import { ContentLayout } from "~/components/ContentLayout";
import { mergeMeta } from "~/config/meta";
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
    en: `Privacy Policy — ${SITE_NAME}`,
    es: `Política de privacidad — ${SITE_NAME}`,
    zh: `隐私政策 — ${SITE_NAME}`,
    ja: `プライバシーポリシー — ${SITE_NAME}`,
    de: `Datenschutzerklärung — ${SITE_NAME}`,
    fr: `Politique de confidentialité — ${SITE_NAME}`,
    pt: `Política de privacidade — ${SITE_NAME}`,
    it: `Informativa sulla privacy — ${SITE_NAME}`,
    ko: `개인정보 처리방침 — ${SITE_NAME}`,
    ar: `سياسة الخصوصية — ${SITE_NAME}`,
    hi: `गोपनीयता नीति — ${SITE_NAME}`,
    uk: `Політика конфіденційності — ${SITE_NAME}`,
    pl: `Polityka prywatności — ${SITE_NAME}`,
    tr: `Gizlilik Politikası — ${SITE_NAME}`,
    nl: `Privacybeleid — ${SITE_NAME}`,
    id: `Kebijakan Privasi — ${SITE_NAME}`,
    vi: `Chính sách quyền riêng tư — ${SITE_NAME}`,
    th: `นโยบายความเป็นส่วนตัว — ${SITE_NAME}`,
    sv: `Integritetspolicy — ${SITE_NAME}`,
    da: `Privatlivspolitik — ${SITE_NAME}`,
    fi: `Tietosuojakäytäntö — ${SITE_NAME}`,
    no: `Personvernerklæring — ${SITE_NAME}`,
    cs: `Zásady ochrany osobních údajů — ${SITE_NAME}`,
    ro: `Politica de confidențialitate — ${SITE_NAME}`,
    ms: `Dasar Privasi — ${SITE_NAME}`,
  };

  const descriptions: Record<LocaleCode, string> = {
    en: `Privacy policy for ${SITE_NAME}. Learn how we handle your data — no advertising, no cross-app tracking, and your projects stay on your device.`,
    es: `Política de privacidad de ${SITE_NAME}. Descubre cómo protegemos tus datos: sin publicidad ni rastreo entre apps, tus archivos permanecen en tu dispositivo.`,
    zh: `${SITE_NAME} 隐私政策。了解我们如何保护你的数据安全——无广告、无跨应用追踪，所有项目文件完全保存在你的本地设备中。`,
    ja: `${SITE_NAME}のプライバシーポリシー。広告やアプリ間トラッキングは行わず、プロジェクトはすべてデバイス内に安全に保存されます。`,
    de: `Datenschutzerklärung für ${SITE_NAME}. Keine Werbung, kein app-übergreifendes Tracking — Ihre Projekte bleiben sicher auf Ihrem Gerät.`,
    fr: `Politique de confidentialité de ${SITE_NAME}. Aucune publicité, aucun suivi inter-applications : vos projets restent sur votre appareil.`,
    pt: `Política de privacidade do ${SITE_NAME}. Seus projetos permanecem seguros no seu dispositivo, sem publicidade nem rastreamento entre aplicativos.`,
    it: `Informativa sulla privacy di ${SITE_NAME}. Nessuna pubblicità né tracciamento tra app: i tuoi progetti rimangono al sicuro sul tuo dispositivo.`,
    ko: `${SITE_NAME} 개인정보 처리방침. 광고나 앱 간 추적 없이 모든 프로젝트는 기기 내에 안전하게 보관됩니다.`,
    ar: `سياسة الخصوصية لتطبيق ${SITE_NAME}. لا إعلانات ولا تتبع بين التطبيقات، وتبقى جميع مشاريعك مخزنة محلياً على جهازك.`,
    hi: `${SITE_NAME} की गोपनीयता नीति। कोई विज्ञापन या क्रॉस-ऐप ट्रैकिंग नहीं — आपके प्रोजेक्ट आपके डिवाइस पर सुरक्षित रहते हैं।`,
    uk: `Політика конфіденційності ${SITE_NAME}. Дізнайтеся, як ми поводимося з вашими даними — без реклами, без міжпрограмного відстеження, а ваші проекти залишаються на пристрої.`,
    pl: `Polityka prywatności dla ${SITE_NAME}. Dowiedz się, jak przetwarzamy Twoje dane — bez reklam, bez śledzenia między aplikacjami, a Twoje projekty pozostają na Twoim urządzeniu.`,
    tr: `${SITE_NAME} için gizlilik politikası. Verilerinizi nasıl işlediğimizi öğrenin: reklam yok, uygulamalar arası takip yok ve projeleriniz cihazınızda kalır.`,
    nl: `Privacybeleid voor ${SITE_NAME}. Ontdek hoe we met uw gegevens omgaan — geen advertenties, geen tracking tussen apps en uw projecten blijven op uw apparaat.`,
    id: `Kebijakan privasi untuk ${SITE_NAME}. Pelajari cara kami menangani data Anda — tanpa iklan, tanpa pelacakan lintas aplikasi, dan proyek Anda tetap ada di perangkat Anda.`,
    vi: `Chính sách quyền riêng tư cho ${SITE_NAME}. Tìm hiểu cách chúng tôi xử lý dữ liệu của bạn: không quảng cáo, không theo dõi và dự án lưu trên thiết bị của bạn.`,
    th: `นโยบายความเป็นส่วนตัวสำหรับ ${SITE_NAME} เรียนรู้วิธีที่เราจัดการข้อมูลของคุณ — ไม่มีโฆษณา ไม่มีการติดตามข้ามแอป และโปรเจกต์ของคุณจะอยู่บนอุปกรณ์ของคุณ`,
    sv: `Integritetspolicy för ${SITE_NAME}. Lär dig hur vi hanterar dina uppgifter — inga annonser, ingen spårning mellan appar och dina projekt stannar på din enhet.`,
    da: `Privatlivspolitik for ${SITE_NAME}. Lær hvordan vi håndterer dine data — ingen reklamer, ingen sporing på tværs af apps, og dine projekter forbliver på din enhed.`,
    fi: `Tietosuojakäytäntö sovellukselle ${SITE_NAME}. Lue miten käsittelemme tietojasi — ei mainoksia, ei sovellusten välistä seurantaa ja projektisi pysyvät laitteellasi.`,
    no: `Personvernerklæring for ${SITE_NAME}. Lær hvordan vi behandler dine data — ingen annonser, ingen sporing på tvers av apper, og prosjektene dine forblir på enheten din.`,
    cs: `Zásady ochrany osobních údajů pro ${SITE_NAME}. Zjistěte, jak nakládáme s vašimi údaji — žádné reklamy, žádné sledování napříč aplikacemi a vaše projekty zůstávají ve vašem zařízení.`,
    ro: `Politica de confidențialitate pentru ${SITE_NAME}. Află cum gestionăm datele tale — fără reclame, fără urmărire între aplicații, iar proiectele tale rămân pe dispozitivul tău.`,
    ms: `Dasar privasi untuk ${SITE_NAME}. Ketahui cara kami mengendalikan data anda — tiada iklan, tiada penjejakan merentas aplikasi dan projek anda kekal pada peranti anda.`,
  };

  const title = titles[locale] || titles.en;
  const description = descriptions[locale] || descriptions.en;
  const url = `${SITE_URL}${localeHref(locale, "/privacy")}`;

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

export const EFFECTIVE_DATE = "December 27, 2026";
const DEVELOPER_NAME = "Nineva Studios";
const DEVELOPER_EMAIL = "tleskiv@ninevastudios.com";

export default function Privacy() {
  const { locale } = useLoaderData<typeof loader>();
  return (
    <ContentLayout locale={locale}>
      <article className="max-w-3xl mx-auto prose-policy">
          <h1>Privacy Policy</h1>
          <p className="meta">
            Effective date: {EFFECTIVE_DATE}
          </p>
          <p>
            This Privacy Policy describes how {DEVELOPER_NAME} ("we", "us", or
            "our") handles information in connection with the{" "}
            <strong>{SITE_NAME}</strong> application for macOS, iOS, iPadOS and
            Windows (the "App"), whether it comes from the App Store, the
            Microsoft Store or our website. We are committed to protecting your
            privacy and being transparent about our practices. The Windows
            version sends less than the others; how it differs is summarized at
            the end of Section 1. Section 9 covers this website,{" "}
            <code>screenshotbro.app</code>, which is separate from the App.
          </p>

          <h2>1. Information We Do Not Collect</h2>
          <p>
            {SITE_NAME} is designed to work entirely on your device. We do{" "}
            <strong>not</strong> collect, transmit, or store:
          </p>
          <ul>
            <li>
              Personal information (name, email address, phone number) — the
              one exception is the email address you enter if you buy Pro on our
              website (Section 4)
            </li>
            <li>
              What you click, type, select, or scroll through — the App records
              no keystrokes, no pointer activity, and no session replay
            </li>
            <li>
              Device identifiers for tracking purposes — nothing the App sends
              is linked to your Apple Account, your device's identifier for
              advertisers, or any profile held elsewhere
            </li>
            <li>Location data</li>
            <li>Advertising identifiers</li>
            <li>
              The contents of your projects — screenshots, imported images,
              fonts, or the text you write. They leave your device only when
              you turn on iCloud sync, export files, start an upload to App
              Store Connect or Google Play, or connect an automation client
              (Sections 3 and 8), and even then they never reach us
            </li>
          </ul>
          <p>
            The App contains <strong>no advertising frameworks</strong> and does
            no cross-app or cross-site tracking. Besides purchase validation
            (<strong>Section 4</strong>), the Mac, iPhone and iPad versions
            include two services that send
            data off your device: a crash and error reporting service,
            which sends technical diagnostics when something goes wrong
            (<strong>Section 5</strong>), and a product analytics service, which
            counts a short, fixed list of milestones such as &ldquo;an export
            finished&rdquo; so we can tell which parts of the App people
            actually reach (<strong>Section 6</strong>). Neither carries the
            contents of your work. The version of {SITE_NAME} downloaded from
            our website also checks our website for updates
            (<strong>Section 7</strong>), and a few features you choose to use
            talk directly to Apple or Google (<strong>Section 8</strong>).
          </p>
          <p>
            <strong>The Windows version.</strong> {SITE_NAME} for Windows, from
            the Microsoft Store or our website, contains{" "}
            <strong>no crash reporting and no product analytics</strong>:
            Sections 5 and 6 do not apply to it. It sends data off your PC only
            to:
          </p>
          <ul>
            <li>
              RevenueCat, to check and activate Pro, which is bought on our
              website (Section 4). The App calls RevenueCat&apos;s web API with
              the anonymous identifier it creates the first time it runs; the
              request carries your IP address and a standard user agent naming
              Windows, but no device model or other identifier.
            </li>
            <li>
              <code>screenshotbro.app</code>, to check for updates — the
              version downloaded from our website only; the Microsoft Store
              version is updated by the Microsoft Store (Section 7).
            </li>
            <li>
              Apple and Google, only for the store uploads you start, and
              Apple&apos;s public lookup service to show your app&apos;s icon
              (Section 8).
            </li>
          </ul>
          <p>
            It has no iCloud sync and no automatic translation, so the parts
            of Sections 3 and 8 about those do not apply. Leaving a rating
            opens the Microsoft Store&apos;s own review page, which is governed
            by{" "}
            <a
              href="https://privacy.microsoft.com/privacystatement"
              target="_blank"
              rel="noopener noreferrer"
            >
              Microsoft&apos;s Privacy Statement
            </a>
            , as are downloads and updates through the Microsoft Store.
          </p>

          <h2>2. Data Stored on Your Device</h2>
          <p>
            All projects, images, custom fonts, and settings you create in{" "}
            {SITE_NAME} are stored locally on your device in the application's
            sandboxed container. On Mac, project files are stored under:
          </p>
          <ul>
            <li>
              <strong>Project data</strong> — screenshot layouts, shapes, text,
              backgrounds, and locale configurations (stored as JSON files in{" "}
              <code>~/Library/Application&nbsp;Support/screenshot/</code>; on
              Windows, in <code>%APPDATA%\Screenshot&nbsp;Bro\data</code>, for both
              the Microsoft Store version and the one from our website)
            </li>
            <li>
              <strong>Imported images and fonts</strong> — copies of files you
              import into your projects
            </li>
            <li>
              <strong>Preferences</strong> — appearance mode, default export
              format, zoom level, and similar settings (stored in UserDefaults)
            </li>
          </ul>
          <p>
            This data never leaves your device unless you explicitly enable
            iCloud sync (see Section 3), export files to a location of your
            choice, upload screenshots and listing text to App Store Connect
            or Google Play, or connect an automation client to the App (see
            Section 8).
          </p>

          <h2>3. iCloud Sync (Optional)</h2>
          <p>
            {SITE_NAME} offers an optional iCloud Drive sync feature that you
            can enable in the App's settings. When enabled:
          </p>
          <ul>
            <li>
              Your project files and imported images are synchronized to your
              personal iCloud Drive account so they are available across your
              Macs, iPads and iPhones.
            </li>
            <li>
              Data is transmitted and stored using Apple's iCloud infrastructure.
              We do not operate any intermediate servers and have no access to
              your iCloud data.
            </li>
            <li>
              iCloud sync is governed by{" "}
              <a
                href="https://www.apple.com/legal/privacy/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Apple's Privacy Policy
              </a>
              .
            </li>
            <li>
              You can disable iCloud sync at any time in the App's settings.
              Disabling sync does not delete data already stored in iCloud; you
              can remove it via macOS System Settings &gt; Apple&nbsp;Account
              &gt; iCloud &gt; Manage Storage, or iPadOS Settings &gt;
              Apple&nbsp;Account &gt; iCloud.
            </li>
          </ul>

          <h2>4. In-App Purchases &amp; Subscriptions (RevenueCat)</h2>
          <p>
            {SITE_NAME} uses{" "}
            <a
              href="https://www.revenuecat.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              RevenueCat
            </a>{" "}
            to manage in-app purchase validation for the Pro entitlement,
            which can be unlocked via a one-time lifetime purchase or an
            auto-renewing subscription. When you start, renew, or restore a
            purchase:
          </p>
          <ul>
            <li>
              RevenueCat receives the transaction receipt from Apple's App
              Store to verify your entitlement. This is standard for all App
              Store purchases, including auto-renewing subscriptions.
            </li>
            <li>
              RevenueCat may process an anonymous app-specific identifier and
              purchase details (product ID, transaction and renewal dates,
              entitlement status, and subscription state such as expiration
              and renewal). No personal information such as your name or
              email is shared.
            </li>
            <li>
              Like any request, those RevenueCat makes carry your IP address,
              and its SDK adds technical context: the App version and build,
              operating system and version, device model, preferred languages,
              and App Store country. On iPhone and iPad it also sends Apple&apos;s
              identifier for vendor — a random ID that Apple gives our apps on
              that device, which is not the advertising identifier and resets
              when all of our apps are removed.
            </li>
            <li>
              On iPhone and iPad only, the App lets RevenueCat collect an Apple
              Ads attribution token through Apple&apos;s AdServices framework.
              RevenueCat exchanges it with Apple to learn whether the App was
              installed after tapping an Apple Ads (Search Ads) ad, and from
              which campaign, so we can tell which ads work. This does not use
              the advertising identifier, does not ask for tracking permission,
              and is not used to track you across other companies&apos; apps or
              websites. The Mac version does not do this.
            </li>
            <li>
              For subscriptions, RevenueCat is also notified by Apple when a
              renewal succeeds, fails, is paused, or is cancelled, so the App
              can keep your entitlement state accurate. We do not see your
              billing details — Apple handles all payment processing.
            </li>
            <li>
              RevenueCat's handling of data is governed by their{" "}
              <a
                href="https://www.revenuecat.com/privacy/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Privacy Policy
              </a>
              .
            </li>
          </ul>
          <p>
            <strong>Purchases on our website.</strong> If you use the version
            of {SITE_NAME} downloaded from our website, or any Windows version
            including the one from the Microsoft Store, Pro is bought through a
            checkout page hosted by RevenueCat, with payments processed by{" "}
            <a
              href="https://stripe.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Stripe
            </a>
            . The checkout collects your email address and payment details;
            Stripe handles the payment details and we never see your card
            number. RevenueCat and Stripe share the email address with us so we
            can send your receipt and activation link and help with refunds or
            moving a purchase. When you open the activation link, the App links
            the purchase to its anonymous RevenueCat identifier — no account is
            created. For refunds or to move a website purchase to another
            computer, email{" "}
            <a href={`mailto:${WEB_PURCHASE_EMAIL}`}>{WEB_PURCHASE_EMAIL}</a>.
          </p>
          <p>
            If you do not make a purchase, RevenueCat still receives the
            anonymous identifier and technical context above each time the App
            checks your entitlement and loads the available products, and on
            iPhone and iPad the Apple Ads attribution token, but no purchase
            details. Subscription terms,
            including auto-renewal and cancellation, are described in our{" "}
            <a href={`${SITE_URL}/terms`}>Terms of Use</a>.
          </p>

          <h2>5. Crash and Error Reporting (Sentry)</h2>
          <p>This section does not apply to the Windows version.</p>
          <p>
            To find and fix bugs, {SITE_NAME} uses{" "}
            <a
              href="https://sentry.io/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Sentry
            </a>{" "}
            to report crashes, unhandled errors, and cases where the App stops
            responding (freezes of roughly three seconds or more). An error
            report is sent only when something actually goes wrong — the App
            does not record what you click, type, select, or scroll through.
            Separately, the App sends a minimal record of each app run,
            described under <em>App run records</em> below, and a short list of
            product milestones described in <strong>Section 6</strong>.
          </p>
          <p>An error report contains technical diagnostics:</p>
          <ul>
            <li>
              The error or crash itself — the exception type, message, and stack
              trace showing which code was running
            </li>
            <li>
              A short trail of recent in-app events leading up to the error —
              for example that the App launched, a project was opened, an export
              started and finished, or which editing action was performed
              (&ldquo;Move Shape&rdquo;, &ldquo;Undo&rdquo;). Each entry carries
              only counts, settings values, and durations — the number of rows,
              templates or locales involved, the export format, elapsed
              milliseconds — never the names or contents of your projects, rows,
              locales, or files. Repeated identical actions are collapsed into a
              single entry with a count.
            </li>
            <li>
              If you use the App Store Connect or Google Play upload features,
              entries for the network requests the App made to Apple's and
              Google's publishing APIs — the address and outcome only. Query
              strings and URL fragments, which is where those APIs carry
              identifiers and access tokens, are stripped before the report
              leaves your device.
            </li>
            <li>
              Device and app context — device model, operating system version,
              App version and build number, language and region settings, and
              memory and storage state at the time of the error, plus the free
              space on your disk when a save, copy, or export fails
            </li>
            <li>
              Labels describing how the App was configured — whether projects are
              stored locally or in iCloud, whether Pro is unlocked, whether the
              local MCP server is running, which App version this installation
              first ran, and whether the previous run crashed — together with a
              summary of the open document expressed purely as counts (how many
              rows, templates, shapes, locales, and images it contains, and which
              device categories it targets)
            </li>
            <li>
              A random installation identifier, and the anonymous RevenueCat
              identifier (see below)
            </li>
          </ul>
          <p>
            <strong>Identifiers.</strong> Reports are tagged with a random
            identifier that the App generates the first time it runs and stores
            on your device. It is not derived from your device, your Apple
            Account, or anything about you — it exists so that repeated crashes
            from one installation can be recognised as related, and so that a
            problem you email us about can be matched to the reports we already
            received. The anonymous app user ID that RevenueCat assigns to every
            installation, whether or not you buy anything (see Section 4), is
            attached to reports as well, so that a purchase-related bug can be
            traced to the transaction that triggered it, and the two anonymous
            identifiers are associated with one another in our analytics tool
            (Section 6) so that a purchase can be attributed to the installation
            that made it. Neither identifier is
            joined to anything that identifies you personally, with one
            exception: if you bought Pro on our website, RevenueCat keeps the
            email address you entered at checkout with that purchase, and
            therefore with its anonymous identifier. On Mac, both values are
            copied by Settings ▸ General ▸ Copy Diagnostics, alongside your App
            version, storage mode, language, and project counts; that
            information is placed on your clipboard and is sent to us only if you
            choose to paste it into a support email. On Mac, iPhone and iPad, the
            RevenueCat identifier is also shown as <em>RevenueCat ID</em> under
            Settings ▸ Purchase. The iPhone and iPad versions do not currently
            display the installation identifier.
          </p>
          <p>
            <strong>App run records.</strong> In addition to error reports,
            Sentry's SDK sends a small record when the App starts and when it
            stops, so we can tell whether a crash affects one user in ten or one
            in a thousand. Such a record says only that a copy of the App ran: the
            App version, whether it was a release or debug build, how long the run
            lasted, whether it ended normally or in a crash, and an anonymous
            per-installation identifier generated by the Sentry SDK. It contains
            no in-app events, no document information, and none of the labels
            listed above.
          </p>
          <p>
            <strong>What reports never contain.</strong> Reports do{" "}
            <strong>not</strong> include your projects, screenshots, imported
            images, fonts, or any text you write in the App. The App does not
            attach screenshots of its own window, view hierarchies, or its log
            output to reports, and performance tracing is switched off, so no
            timing data is collected about normal use. We have configured Sentry
            not to send personally identifiable information such as your IP
            address or device name. File paths that appear in technical error
            messages are rewritten before sending to remove your operating system
            user name — <code>/Users/yourname/…</code> becomes{" "}
            <code>/Users/~/…</code>.
          </p>
          <p>
            <strong>Reports from the operating system.</strong> On macOS and
            iPadOS, the App also receives crash, hang, and disk-write diagnostics
            from Apple's MetricKit — a system service that captures problems the
            App cannot observe from the inside, such as a freeze while it is
            quitting — and forwards them to Sentry. On iPadOS, a report is also
            sent when the system itself terminates the App in the background, for
            example to reclaim memory.
          </p>
          <p>
            Crash reporting is enabled by default and is currently not
            configurable in the App's settings. Reports are transmitted over an
            encrypted connection to Sentry, hosted in the United States, which
            processes them on our behalf
            under their{" "}
            <a
              href="https://sentry.io/privacy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacy Policy
            </a>
            . We use this data only to diagnose and fix problems in the App.
          </p>

          <h2>6. Product Analytics (PostHog)</h2>
          <p>This section does not apply to the Windows version.</p>
          <p>
            To understand which parts of {SITE_NAME} people actually reach — how
            many installations finish the introduction, create a project, get as
            far as an export — the App sends a short, fixed list of milestone
            events to{" "}
            <a
              href="https://posthog.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              PostHog
            </a>
            , hosted in the United States. Apart from the Apple Ads attribution
            described in Section 4, this is the only feature of the App whose
            purpose is to observe use rather than to serve you directly, so it is
            described here in full.
          </p>
          <p>
            <strong>What is sent.</strong> The complete list of events, as named
            in the App's source code:
          </p>
          <ul>
            <li>
              <code>app_launched</code>, and the standard install / update / open
              / background lifecycle records
            </li>
            <li>
              <code>$screen</code> — one record each time you open one of the
              App&apos;s own windows or full-screen panels, carrying that
              window&apos;s fixed internal name but nothing about what is in it.
              The complete list of names is{" "}
              <code>editor</code>, <code>no_project</code>,{" "}
              <code>new_project</code>, <code>projects</code>,{" "}
              <code>settings</code>, <code>help</code>,{" "}
              <code>onboarding</code>, <code>paywall</code>,{" "}
              <code>purchase_celebration</code>,{" "}
              <code>developer_rating</code> (versions before 4.25),{" "}
              <code>export_destination</code>, <code>showcase_export</code>,{" "}
              <code>asc_upload</code>, <code>asc_metadata</code>,{" "}
              <code>asc_experiment_upload</code> (versions before 4.28),{" "}
              <code>google_play_upload</code>,{" "}
              <code>manage_locales</code>, and{" "}
              <code>translation_overview</code>
            </li>
            <li>
              <code>onboarding_started</code>,{" "}
              <code>onboarding_step_viewed</code>,{" "}
              <code>onboarding_completed</code>, <code>onboarding_skipped</code>
            </li>
            <li>
              <code>project_created</code> (whether from a blank project, a
              bundled template, or a duplicate), <code>project_deleted</code>,{" "}
              <code>template_applied</code>
            </li>
            <li>
              <code>screenshots_imported</code>, <code>locale_added</code>,{" "}
              <code>translation_run</code>
            </li>
            <li>
              <code>export_started</code>, <code>export_finished</code>,{" "}
              <code>export_failed</code>, <code>export_routed</code>,{" "}
              <code>export_abandoned</code>
            </li>
            <li>
              <code>store_upload_finished</code>,{" "}
              <code>store_upload_failed</code>
            </li>
            <li>
              <code>paywall_shown</code>, <code>paywall_dismissed</code>,{" "}
              <code>purchase_completed</code>, <code>purchase_failed</code>,{" "}
              <code>purchase_restored</code>
            </li>
            <li>
              <code>developer_rating_shown</code>,{" "}
              <code>developer_rating_dismissed</code>,{" "}
              <code>developer_rating_accepted</code> (versions before 4.25),{" "}
              <code>review_prompt_requested</code> (when the App asks Apple to
              show its standard rating prompt, with what triggered it and how
              many exports or uploads you have completed),{" "}
              <code>rate_app_tapped</code> (whether from the menu or Settings)
            </li>
            <li>
              <code>testflight_graduation_shown</code>,{" "}
              <code>testflight_graduation_dismissed</code>,{" "}
              <code>testflight_graduation_accepted</code> — only in TestFlight
              beta builds
            </li>
            <li>
              <code>mcp_server_toggled</code>, <code>mcp_server_started</code>,{" "}
              <code>mcp_server_start_failed</code>,{" "}
              <code>mcp_session_started</code>,{" "}
              <code>mcp_session_finished</code>, <code>mcp_tool_called</code> —
              only if you turn on the optional local automation server
            </li>
          </ul>
          <p>
            Each event may carry <strong>counts, settings values, durations and
            outcomes</strong>: how many rows, templates, languages or images were
            involved, the export format, which destination was chosen, whether an
            upload succeeded or was cancelled, the identifier of one of{" "}
            {SITE_NAME}&apos;s own bundled templates, the name of one of the
            automation server&apos;s own tools. Each event also carries the name
            of the window you were on when it happened, taken from the same fixed
            list above, so that a milestone can be read in context. Alongside
            them, the analytics service records the App version and build,
            whether the copy came from the App Store or our website, the
            platform, your device model, operating system version, language, time
            zone, screen size, and whether you are on Wi-Fi or cellular — the
            same class of technical context as a crash report.
          </p>
          <p>
            <strong>What is never sent.</strong> No project, row, or language
            names. No screenshots, imported images, custom fonts, or any text you
            write. No file names or file paths. No record of what you type,
            select, scroll, or hover over, and no record of the individual
            buttons, menus, or controls you click — only which of the App&apos;s
            own windows and panels were opened, by the fixed internal names
            listed above. No screen recordings or session replay. The App
            enforces this in code rather than by convention: an event property
            must be one of a fixed list of names, and any free text on a property
            outside a small allow-list of {SITE_NAME}&apos;s own vocabulary is
            discarded before the event leaves your device.
          </p>
          <p>
            <strong>Identifiers and location.</strong> Events are labelled with
            the same random installation identifier described in Section 5, which
            is also linked to the anonymous RevenueCat identifier so that a
            purchase can be attributed to the installation that made it. The
            analytics library also tags events with a random session identifier
            that changes when you come back to the App after a break, so that
            events from one sitting can be read together.
            The App sets the reported IP address to zero, so PostHog does not
            derive your city, region, or country from it. If you use the optional
            local automation server, its events also carry a random identifier
            generated for that working session and discarded afterwards, so that
            the tools an agent used can be counted as one session rather than as
            unrelated events; it is not tied to you or to your installation
            across sessions. Nothing sent is linked to your name or Apple
            Account, which we do not hold. If you bought Pro on our website, the
            anonymous RevenueCat identifier is associated in RevenueCat with the
            email address you entered at checkout (Section 4); the events
            themselves never contain it.
          </p>
          <p>
            Product analytics is enabled by default and is currently not
            configurable in the App&apos;s settings. It is switched off entirely
            in development and test builds. Data is transmitted over an encrypted
            connection to PostHog, which processes it on our behalf under their{" "}
            <a
              href="https://posthog.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacy Policy
            </a>
            . We use it only to decide what to build and fix next.
          </p>

          <h2>7. Software Updates (Direct-Download Version)</h2>
          <p>
            The App Store version is updated by the App Store, and this section
            does not apply to it. The version of {SITE_NAME} downloaded from our
            website uses{" "}
            <a
              href="https://sparkle-project.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Sparkle
            </a>
            , an open-source updater built into the App, to check for new
            versions. It periodically downloads a list of available versions
            from <code>screenshotbro.app</code>, and when you choose to install
            an update, the update itself.
          </p>
          <p>
            These requests carry only what any web request does: your IP
            address and a user agent naming the App and its version. The App
            does not send Sparkle&apos;s optional system profile, so no device
            model, hardware, or operating system details are included, and no
            identifier, purchase information, or project data is sent.
            Automatic update checks are enabled by default; you can turn them
            off with <strong>Automatically check for updates</strong> under
            Settings ▸ About, and still check by hand with{" "}
            <strong>Check for Updates…</strong>. Sparkle asks before
            installing an update unless you have chosen to have it install
            updates automatically.
          </p>
          <p>
            <strong>Windows.</strong> The Microsoft Store version is updated by
            the Microsoft Store and does not check by itself. The Windows version
            downloaded from our website checks the same way, with the open-source
            electron-updater: about once a day it downloads a list of available
            versions from <code>screenshotbro.app</code>, and, when you choose to
            install one, the installer from <code>downloads.screenshotbro.app</code>.
            These requests carry your IP address and a standard user agent, but
            no identifier, purchase information, or project data. You can turn
            automatic checks off under Settings ▸ About, and it asks before
            installing an update.
          </p>

          <h2>8. Store Uploads, Translation, and Automation</h2>
          <p>
            These features send nothing unless you use them, and none of them
            sends anything to us.
          </p>
          <ul>
            <li>
              <strong>App Store Connect and Google Play uploads.</strong> If you
              add your own App Store Connect API key or Google Play service
              account, the App connects directly to Apple&apos;s App Store
              Connect API or Google&apos;s Google Play Developer API (signing in
              through Google&apos;s OAuth service) when you open those screens
              or start an upload. It reads your apps, versions, existing
              screenshots and, from App Store Connect, store listing text. It
              uploads the screenshots you choose to send and, to App Store
              Connect, any listing text you edit in the App — name, subtitle,
              description, keywords, promotional text, what&apos;s new, and
              support, marketing and privacy policy URLs — including product
              page experiments when you upload to one. Your credentials are
              kept in your device&apos;s Keychain (on Windows, in a file
              encrypted for your Windows user account), are not synced, and are
              sent only to Apple or Google. Apple and Google handle this data as the
              providers of your developer accounts, under the{" "}
              <a
                href="https://www.apple.com/legal/privacy/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Apple Privacy Policy
              </a>{" "}
              and the{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Privacy Policy
              </a>
              .
            </li>
            <li>
              <strong>App Store lookups.</strong> To show your app&apos;s icon
              in the App Store Connect screens, the App looks up its bundle
              identifier in Apple&apos;s public iTunes lookup service. Settings ▸
              About lists our other apps using the same service, sending your
              device&apos;s region code so names and prices match your store,
              and TestFlight beta builds use it to check whether a newer version
              is on the App Store. These requests carry your IP address, as any
              web request does, but no identifier.
            </li>
            <li>
              <strong>Translation and background removal.</strong>{" "}
              Auto-translate uses Apple&apos;s Translation framework, which
              translates on your device; the system may download language files
              from Apple the first time you use a language. Background removal
              uses Apple&apos;s Vision framework, also on your device. Your text
              and images are not sent to us or to any AI or translation service.
            </li>
            <li>
              <strong>Local automation server (Mac and Windows).</strong> If
              you turn it on under Settings ▸ Automation, the App runs an MCP
              server that accepts connections only from your own computer
              (<code>127.0.0.1</code>) and only with an access token kept on
              your device (in the Keychain on Mac). AI agents and other MCP clients you connect can read and
              change your projects, including their text and images, and export
              screenshots. What such a tool does with that content — including
              sending it to an AI provider — is governed by that tool and its
              provider, not by this policy.
            </li>
          </ul>

          <h2 id="website">9. This Website and Cookies</h2>
          <p>
            This section is about visiting <code>screenshotbro.app</code>, not
            about the App. The App does not use Google Analytics.
          </p>
          <p>
            <strong>Google Analytics.</strong> We use Google Analytics 4 to
            understand how visitors find and use the website: which pages are
            viewed, the referring site or campaign, the approximate location
            Google derives from your IP address, the device and browser type,
            clicks on the download, App Store and purchase links, and file
            downloads from the free tools (only which tool was used). We ask
            Google to anonymize IP addresses. With your consent, Google
            Analytics sets first-party cookies (<code>_ga</code> and{" "}
            <code>_ga_*</code>) to tell visits apart. When you arrive from a
            Google ad, the page also records that you clicked a download or App
            Store link, so we can tell which ads work.
          </p>
          <p>
            <strong>Your choice.</strong> We use Google Consent Mode. If you
            visit from the European Economic Area, the United Kingdom or
            Switzerland, analytics and advertising storage are off until you
            choose <strong>Accept</strong> in the cookie banner; until then, and
            if you choose <strong>Reject</strong>, no Google Analytics cookies are
            set and Google receives only cookieless signals (for example, that a
            page was viewed) without an identifier. Elsewhere, analytics is on
            by default. Wherever you are, you can change your choice at any time
            with <strong>Cookie settings</strong> at the bottom of every page.
          </p>
          <p>
            Your choice is saved in your browser&apos;s local storage on this
            device (the <code>consent</code> key), as is the light or dark theme
            if you pick one (the <code>theme</code> key). Neither is sent to us.
            Clearing your browser&apos;s site data resets both.
          </p>
          <p>
            <strong>Free tools.</strong> The tools under{" "}
            <code>screenshotbro.app/tools</code> work in your browser. The
            pictures, app names, keywords and other text that you add are not
            uploaded to us. A share link holds your text and settings after the
            {" "}<code>#</code> sign, and browsers do not send that part to a
            server; it stays in your browser&apos;s session storage until you
            close the tab. If you look up an app, or open a share link that
            contains one, your browser sends the search words or the app ID
            directly to Apple. The screenshot gallery and
            the lookup load icons and screenshots from Apple&apos;s image
            servers, which receive your IP address and browser details.
          </p>
          <p>
            <strong>Embedded badges.</strong> The site footer shows badge images
            hosted by Product Hunt and TrustMRR. As with any image, your browser
            requests them from those services, which receive your IP address and
            browser details.
          </p>
          <p>
            Google processes website analytics data under its own{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              privacy policy
            </a>{" "}
            and keeps it for the retention period set in our Google Analytics
            property.
          </p>

          <h2>10. Third-Party Services Summary</h2>
          <table>
            <thead>
              <tr>
                <th>Service</th>
                <th>Purpose</th>
                <th>Data shared</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Apple iCloud Drive</td>
                <td>Optional project sync</td>
                <td>Project files (only if user enables sync)</td>
              </tr>
              <tr>
                <td>RevenueCat</td>
                <td>
                  Purchase validation; website checkout; Apple Ads attribution
                  (iPhone and iPad)
                </td>
                <td>
                  Anonymous ID, transaction receipt, device and app version
                  info; on iPhone and iPad, the identifier for vendor and an
                  Apple Ads attribution token; for website purchases, the email
                  address entered at checkout
                </td>
              </tr>
              <tr>
                <td>Stripe</td>
                <td>Payment processing for website purchases</td>
                <td>
                  Email address and payment details entered at checkout (only
                  if you buy on our website)
                </td>
              </tr>
              <tr>
                <td>Sentry</td>
                <td>Crash and error reporting (not on Windows)</td>
                <td>
                  Random installation ID, crash and error diagnostics, recent
                  in-app events, app configuration labels and document counts,
                  device and app version info (when an error occurs); a minimal
                  app run record on launch and exit
                </td>
              </tr>
              <tr>
                <td>PostHog</td>
                <td>Product analytics (not on Windows)</td>
                <td>
                  Random installation ID and anonymous RevenueCat ID, a random
                  session ID, a fixed list of milestone events (Section 6) with
                  counts, settings values and outcomes, device and app version
                  info
                </td>
              </tr>
              <tr>
                <td>Apple App Store</td>
                <td>In-app purchases</td>
                <td>Standard App Store transaction data</td>
              </tr>
              <tr>
                <td>Microsoft Store</td>
                <td>Distribution, updates and ratings (Windows)</td>
                <td>
                  Standard Microsoft Store download and review data; no
                  purchases go through it
                </td>
              </tr>
              <tr>
                <td>Google Analytics (website only)</td>
                <td>Website usage statistics (Section 9)</td>
                <td>
                  Pages viewed, referrer, approximate location, device and
                  browser type, link clicks; cookies only with consent where
                  consent is required
                </td>
              </tr>
              <tr>
                <td>screenshotbro.app</td>
                <td>Update checks (direct-download version only)</td>
                <td>IP address and App name and version, as in any web request</td>
              </tr>
              <tr>
                <td>Apple App Store Connect API</td>
                <td>Screenshot and metadata uploads you start (Section 8)</td>
                <td>
                  Your API credentials, the screenshots and listing text you
                  upload
                </td>
              </tr>
              <tr>
                <td>Google Play Developer API</td>
                <td>Screenshot uploads you start (Section 8)</td>
                <td>Your service account credentials, the screenshots you upload</td>
              </tr>
              <tr>
                <td>Apple iTunes lookup</td>
                <td>App icons, our other apps, TestFlight version check (Section 8)</td>
                <td>
                  An app&apos;s bundle or App Store ID, your region code, IP
                  address
                </td>
              </tr>
            </tbody>
          </table>
          <p>
            No other third-party services, SDKs, or frameworks receive data from
            the App. Automation clients you connect to the local server (Section
            8) are your own tools, chosen by you.
          </p>

          <h2>11. Data Retention and Deletion</h2>
          <ul>
            <li>
              <strong>Local data</strong> — all project data and preferences are
              removed when you delete the App, or you can manually delete them
              from{" "}
              <code>~/Library/Application&nbsp;Support/screenshot/</code>. On
              Windows, projects are kept when you uninstall, so that reinstalling
              or switching between the Microsoft Store and website versions keeps
              your work; delete <code>%APPDATA%\Screenshot&nbsp;Bro</code> to
              remove them.
            </li>
            <li>
              <strong>iCloud data</strong> — disable sync in the App's settings,
              then remove files via System Settings on Mac, Settings on iPhone
              or iPad, or iCloud Drive.
            </li>
            <li>
              <strong>Purchase records</strong> — managed by Apple and
              RevenueCat, and by Stripe for website purchases. You can contact
              RevenueCat, or email us with the RevenueCat ID shown under
              Settings ▸ Purchase (on Windows, copied by Settings ▸ General ▸
              Copy Diagnostics), to request deletion of the anonymous records
              associated with your installation and transactions. For a website purchase, email{" "}
              <a href={`mailto:${WEB_PURCHASE_EMAIL}`}>{WEB_PURCHASE_EMAIL}</a>{" "}
              to request deletion of the email address kept with it; payment
              records that the law requires us or Stripe to keep are retained
              for as long as required.
            </li>
            <li>
              <strong>Crash and error reports</strong> — reports and app run
              records are retained by Sentry for a limited period (90 days by
              default) and then deleted automatically. You can also email us to
              request deletion of reports associated with your installation
              identifier, which you can find on Mac under Settings ▸ General ▸
              Copy Diagnostics, or with the RevenueCat ID shown under Settings ▸
              Purchase on any device.
            </li>
            <li>
              <strong>Product analytics</strong> — milestone events are retained
              by PostHog under their standard retention period. Email us with the
              installation identifier from Settings ▸ General ▸ Copy Diagnostics
              (Mac), or the RevenueCat ID from Settings ▸ Purchase (any device),
              and we will delete the events associated with it.
            </li>
          </ul>

          <h2>12. Children&apos;s Privacy</h2>
          <p>
            {SITE_NAME} is not directed at children under the age of 13 and does
            not knowingly collect personal information from children. The only
            personal information we receive from any user is the email address
            entered when buying Pro on our website.
          </p>

          <h2>13. Security</h2>
          <p>
            The App runs inside Apple's app sandbox on macOS, iOS and iPadOS, which
            restricts file system access and network capabilities. On Windows,
            its interface runs in a sandboxed process with no direct access to
            your files or the network. All data at rest is protected
            by platform storage encryption and iCloud encryption when
            applicable. The limited data the App does send — purchase
            validation, crash reports, analytics events, update checks, App
            Store lookups, and the store uploads you start — is transmitted
            over encrypted HTTPS connections. The local automation server
            accepts connections only from your own computer.
          </p>

          <h2>14. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. The updated
            version will be posted at{" "}
            <a href={`${SITE_URL}/privacy`}>{SITE_URL}/privacy</a> with a
            revised effective date. We encourage you to review this page
            periodically.
          </p>

          <h2>15. Contact Us</h2>
          <p>
            If you have questions or concerns about this Privacy Policy or the
            App's data practices, please contact us:
          </p>
          <p>
            <strong>{DEVELOPER_NAME}</strong>
            <br />
            <a href={`mailto:${DEVELOPER_EMAIL}`}>{DEVELOPER_EMAIL}</a>
          </p>
      </article>
    </ContentLayout>
  );
}
