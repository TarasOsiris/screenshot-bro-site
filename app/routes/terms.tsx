import type { Route } from "./+types/terms";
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
    en: `Terms of Use — ${SITE_NAME}`,
    es: `Términos de uso — ${SITE_NAME}`,
    zh: `使用条款与最终用户许可协议 — ${SITE_NAME}`,
    ja: `利用規約・EULA — ${SITE_NAME}`,
    de: `Nutzungsbedingungen — ${SITE_NAME}`,
    fr: `Conditions d'utilisation — ${SITE_NAME}`,
    pt: `Termos de uso — ${SITE_NAME}`,
    it: `Termini di utilizzo — ${SITE_NAME}`,
    ko: `이용약관 및 EULA — ${SITE_NAME}`,
    ar: `شروط الاستخدام — ${SITE_NAME}`,
    hi: `उपयोग की शर्तें — ${SITE_NAME}`,
    uk: `Умови використання — ${SITE_NAME}`,
    pl: `Warunki korzystania — ${SITE_NAME}`,
    tr: `Kullanım Koşulları — ${SITE_NAME}`,
    nl: `Gebruiksvoorwaarden — ${SITE_NAME}`,
    id: `Syarat Penggunaan — ${SITE_NAME}`,
    vi: `Điều khoản sử dụng — ${SITE_NAME}`,
    th: `ข้อกำหนดการใช้งาน — ${SITE_NAME}`,
    sv: `Användarvillkor — ${SITE_NAME}`,
    da: `Brugervilkår — ${SITE_NAME}`,
    fi: `Käyttöehdot — ${SITE_NAME}`,
    no: `Brukervilkår — ${SITE_NAME}`,
    cs: `Podmínky použití — ${SITE_NAME}`,
    ro: `Termeni de utilizare — ${SITE_NAME}`,
    ms: `Syarat Penggunaan — ${SITE_NAME}`,
  };

  const descriptions: Record<LocaleCode, string> = {
    en: `Terms of Use, EULA, and subscription terms for ${SITE_NAME} — auto-renewing subscriptions, lifetime purchase, cancellation, and refunds.`,
    es: `Términos de uso, CLUF y suscripciones de ${SITE_NAME}: suscripciones autorenovables, compra de por vida y reembolsos.`,
    zh: `${SITE_NAME} 使用条款、EULA 协议与订阅政策：自动续订、终身版购买、退款及取消政策说明。`,
    ja: `${SITE_NAME}の利用規約、EULA、サブスクリプションおよび買い切りプランの条件。`,
    de: `Nutzungsbedingungen, EULA und Abonnementbedingungen für ${SITE_NAME}.`,
    fr: `Conditions d'utilisation, CLUF et politique d'abonnement pour ${SITE_NAME}.`,
    pt: `Termos de uso, EULA e condições de assinatura do ${SITE_NAME}.`,
    it: `Termini di utilizzo, EULA e condizioni di abbonamento per ${SITE_NAME}.`,
    ko: `${SITE_NAME} 이용약관, EULA 및 구독/평생 라이선스 조건 안내.`,
    ar: `شروط الاستخدام واتفاقية الترخيص وسياسة الاشتراكات لتطبيق ${SITE_NAME}.`,
    hi: `${SITE_NAME} के उपयोग की शर्तें, EULA और सदस्यता की शर्तें।`,
    uk: `Умови використання, EULA та умови підписки для ${SITE_NAME} — підписки з автопродовженням, довічна покупка, скасування та повернення коштів.`,
    pl: `Warunki korzystania, EULA i zasady subskrypcji dla ${SITE_NAME} — subskrypcje z automatycznym odnawianiem, zakup dożywotni, anulowanie i zwroty.`,
    tr: `${SITE_NAME} için Kullanım Koşulları, EULA ve abonelik şartları — otomatik yenilenen abonelikler, ömür boyu satın alma, iptal ve para iadeleri.`,
    nl: `Gebruiksvoorwaarden, EULA en abonnementsvoorwaarden voor ${SITE_NAME} — automatisch verlengende abonnementen, levenslange aankoop, annulering en terugbetalingen.`,
    id: `Syarat Penggunaan, EULA, dan ketentuan langganan untuk ${SITE_NAME} — langganan perpanjangan otomatis, pembelian seumur hidup, pembatalan, dan pengembalian dana.`,
    vi: `Điều khoản sử dụng, EULA và điều khoản đăng ký cho ${SITE_NAME} — đăng ký tự động gia hạn, mua trọn đời, hủy và hoàn tiền.`,
    th: `ข้อกำหนดการใช้งาน EULA และเงื่อนไขการสมัครสมาชิกสำหรับ ${SITE_NAME} — การต่ออายุอัตโนมัติ การซื้อตลอดชีพ การยกเลิก และการคืนเงิน`,
    sv: `Användarvillkor, EULA och prenumerationsvillkor för ${SITE_NAME} — automatiskt förnyade prenumerationer, livstidslicens, uppsägning och återbetalning.`,
    da: `Brugervilkår, EULA og abonnementsbetingelser for ${SITE_NAME} — automatiskt fornyede abonnementer, livstidsadgang, opsigelse og refusion.`,
    fi: `Käyttöehdot, EULA ja tilaussopimukset sovellukselle ${SITE_NAME} — automaattisesti uusiutuvat tilaukset, elinikäinen ostos, peruminen ja hyvitykset.`,
    no: `Brukervilkår, EULA og abonnementsvilkår for ${SITE_NAME} — automatisk fornyende abonnementer, livstidskjøp, kansellering og refusjoner.`,
    cs: `Podmínky použití, EULA a podmínky předplatného pro ${SITE_NAME} — automatické obnovování, doživotní nákup, zrušení a refundace.`,
    ro: `Termeni de utilizare, EULA și condiții de abonament pentru ${SITE_NAME} — abonamente cu reînnoire automată, achiziție pe viață, anulare și rambursări.`,
    ms: `Syarat Penggunaan, EULA dan terma langganan untuk ${SITE_NAME} — langganan pembaharuan automatik, pembelian seumur hidup, pembatalan dan bayaran balik.`,
  };

  const title = titles[locale] || titles.en;
  const description = descriptions[locale] || descriptions.en;
  const url = `${SITE_URL}${localeHref(locale, "/terms")}`;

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

export const EFFECTIVE_DATE = "October 1, 2026";
const DEVELOPER_NAME = "Nineva Studios";
const DEVELOPER_EMAIL = "tleskiv@ninevastudios.com";

export default function Terms() {
  const { locale } = useLoaderData<typeof loader>();
  return (
    <ContentLayout locale={locale}>
      <article className="max-w-3xl mx-auto prose-policy">
        <h1>Terms of Use</h1>
        <p className="meta">Effective date: {EFFECTIVE_DATE}</p>
        <p>
          These Terms of Use ("Terms") govern your use of the{" "}
          <strong>{SITE_NAME}</strong> application for macOS, iOS and iPadOS (the
          "App") provided by {DEVELOPER_NAME} ("we", "us", or "our"). The App
          is distributed through the App Store (the "App Store version") and,
          for Mac, as a direct download from{" "}
          <a href={`${SITE_URL}/download`}>our website</a> (the
          "direct-download version"). By downloading, installing, or using
          either version, you agree to these Terms. If you do not agree, do not
          use the App.
        </p>

        <h2>1. License (EULA)</h2>
        <p>
          The App is licensed, not sold, to you. Subject to your compliance
          with these Terms, we grant you a limited, non-exclusive,
          non-transferable, revocable license to install and use the App on
          Apple-branded devices that you own or control, as permitted by the
          App Store{" "}
          <a
            href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Standard EULA
          </a>
          . Where these Terms conflict with the Standard EULA, these Terms
          apply to the extent permitted by Apple.
        </p>
        <p>
          The Standard EULA applies to the App Store version only. The
          direct-download version is licensed under these Terms alone, on the
          same scope: a limited, non-exclusive, non-transferable, revocable
          license to install and use it on Macs that you own or control.
        </p>

        <h2>2. In-App Purchases</h2>
        <p>
          {SITE_NAME} is free to download and includes a free tier with
          limited features. Additional capabilities ("Pro") can be unlocked by
          purchasing one of the offerings made available inside the App. We
          may offer Pro access as a one-time lifetime purchase, an
          auto-renewing subscription, or both. The exact offerings and prices
          shown inside the App at the time of purchase are the binding ones.
        </p>

        <h3>2.1 Lifetime Purchase</h3>
        <ul>
          <li>
            The lifetime purchase is a one-time, non-recurring payment that
            unlocks the Pro entitlement — for the Apple Account that bought it
            in the App Store version, or as described in Section 2.5 for a
            purchase made on our website.
          </li>
          <li>
            It does not auto-renew and is not a subscription. Future major
            versions or new features may be sold separately.
          </li>
        </ul>

        <h3>2.2 Auto-Renewing Subscriptions</h3>
        <p>
          Subscriptions are offered in the App Store version only. Subscriptions
          to {SITE_NAME} Pro are <strong>auto-renewing</strong>. The following
          terms apply, in
          accordance with Apple's App Store guidelines:
        </p>
        <ul>
          <li>
            <strong>Title and length:</strong> "{SITE_NAME} Pro" subscriptions
            are offered in monthly and yearly periods. The exact period and
            price are displayed in the App before you confirm the purchase.
          </li>
          <li>
            <strong>Billing:</strong> Payment is charged to your Apple Account
            at confirmation of purchase.
          </li>
          <li>
            <strong>Auto-renewal:</strong> Your subscription automatically
            renews at the same price and period unless auto-renew is turned
            off at least 24 hours before the end of the current period. Your
            Apple Account is charged for renewal within 24 hours prior to the
            end of the current period.
          </li>
          <li>
            <strong>Free trial or introductory offer:</strong> If a free trial
            or introductory offer is provided, any unused portion is forfeited
            when you purchase a subscription, where applicable.
          </li>
          <li>
            <strong>Manage and cancel:</strong> You can manage and cancel your
            subscription by going to your Apple Account settings on your Mac
            (System Settings &gt; Apple Account &gt; Media &amp; Purchases
            &gt; Manage), on your iPad (Settings &gt; Apple Account &gt;
            Subscriptions), or at{" "}
            <a
              href="https://apps.apple.com/account/subscriptions"
              target="_blank"
              rel="noopener noreferrer"
            >
              apps.apple.com/account/subscriptions
            </a>
            . Cancellation takes effect at the end of the current paid period.
          </li>
          <li>
            <strong>Price changes:</strong> If we change the price of a
            subscription, Apple will notify you and ask for your consent
            before continuing the subscription, as required by the App Store.
          </li>
        </ul>

        <h3>2.3 Refunds</h3>
        <p>
          Purchases made in the App Store version are processed by Apple. Refunds are handled by Apple
          and governed by the App Store policies. To request a refund, visit{" "}
          <a
            href="https://reportaproblem.apple.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            reportaproblem.apple.com
          </a>
          . Refunds for purchases made on our website are covered in Section
          2.5.
        </p>

        <h3>2.4 Restoring Purchases</h3>
        <p>
          In the App Store version, you can restore previous purchases on a new
          Mac, iPad or iPhone signed in to the same Apple Account by using the "Restore Purchases" action inside
          the App. Restored entitlements are validated against the App Store and
          our purchase processor (RevenueCat).
        </p>

        <h3>2.5 Purchases on Our Website (Direct Download)</h3>
        <p>
          The version of {SITE_NAME} downloaded from our website is not sold
          through the App Store. Its Pro lifetime purchase is made on our
          website: RevenueCat hosts the checkout and Stripe processes the
          payment. No account is required. After checkout you receive a
          single-use activation link (on the confirmation page and by email)
          that unlocks Pro in the copy of the App that opens it.
        </p>
        <p>
          A web purchase unlocks the direct-download version only; App Store
          purchases unlock the App Store version only. To move a web purchase to
          another Mac, or to request a refund for one, email{" "}
          <a href={`mailto:${WEB_PURCHASE_EMAIL}`}>{WEB_PURCHASE_EMAIL}</a>{" "}
          with the email address used at checkout.
        </p>

        <h2>3. Acceptable Use</h2>
        <ul>
          <li>
            You agree not to reverse engineer, decompile, or attempt to
            extract the source code of the App, except as permitted by law.
          </li>
          <li>
            You are responsible for the screenshots, images, fonts, and other
            content you import into the App and for ensuring you have the
            rights to use them. You retain ownership of your content.
          </li>
          <li>
            Do not use the App to create or distribute content that is
            unlawful, infringing, or that violates third-party rights.
          </li>
        </ul>

        <h2>4. Your Content</h2>
        <p>
          {SITE_NAME} stores your projects locally on your device and, if you
          enable iCloud sync, in your personal iCloud Drive. We do not collect
          or have access to your projects, screenshots, or fonts. See our{" "}
          <a href={`${SITE_URL}/privacy`}>Privacy Policy</a> for details.
        </p>

        <h2>5. Updates</h2>
        <p>
          We may release updates to the App. The App Store version is updated
          through the App Store. The direct-download version checks our website
          for updates using its built-in updater (Sparkle) and offers to
          install them; each update is signed by us and notarized by Apple, and
          the updater refuses an update whose signature does not match. You can
          also check manually with "Check for Updates…" in the App menu. Some
          updates may add, change, or remove features. Pro entitlements remain
          tied to your Apple Account in the App Store version, and to the
          activated copy of the App in the direct-download version.
        </p>

        <h2>6. Disclaimers</h2>
        <p>
          The App is provided "as is" and "as available" without warranties
          of any kind, express or implied, including merchantability, fitness
          for a particular purpose, and non-infringement. We do not warrant
          that the App will be error-free or uninterrupted, or that exports
          will always be accepted by App Store Connect, Google Play, or any
          other third-party service.
        </p>

        <h2>7. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, {DEVELOPER_NAME} shall not
          be liable for any indirect, incidental, special, consequential, or
          punitive damages, or any loss of profits, data, or goodwill arising
          from or related to your use of the App. Our total liability for any
          claim shall not exceed the amount you paid for the App in the
          twelve months preceding the event giving rise to the claim.
        </p>

        <h2>8. Termination</h2>
        <p>
          You may stop using the App and delete it at any time. We may
          suspend or terminate your access to the App if you materially
          breach these Terms. Sections that by their nature should survive
          termination (including disclaimers, limitation of liability, and
          governing law) will survive.
        </p>

        <h2>9. Governing Law</h2>
        <p>
          These Terms are governed by the laws of Ukraine, without regard to
          conflict-of-law principles. To the extent the App Store
          Standard EULA applies, that document's governing-law and
          jurisdiction terms control where they conflict with this section.
        </p>

        <h2>10. Changes to These Terms</h2>
        <p>
          We may update these Terms from time to time. The updated version
          will be posted at <a href={`${SITE_URL}/terms`}>{SITE_URL}/terms</a>{" "}
          with a revised effective date. Continued use of the App after the
          new Terms take effect constitutes acceptance.
        </p>

        <h2>11. Contact</h2>
        <p>
          For questions about these Terms, contact us:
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
