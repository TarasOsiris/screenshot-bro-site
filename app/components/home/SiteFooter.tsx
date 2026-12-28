import { DiscordGlyph, RedditGlyph, ThreadsGlyph, XGlyph } from "~/components/home/icons";
import {
  COMMUNITY_LINKS,
  COMPARISON_LINKS,
  DISCORD_INVITE_URL,
  LEGAL_LINKS,
  MORE_APPS,
  NINEVA_STUDIOS_NAME,
  NINEVA_STUDIOS_URL,
  PRODUCT_LINKS,
  REDDIT_COMMUNITY_URL,
  SITE_NAME,
  THREADS_URL,
  X_PROFILE_URL,
  type SecondaryLink,
} from "~/config/site";
import { useHomeCopy } from "~/config/home-copy";
import type { HomeCopy, LocaleCode } from "~/config/localization";
import { SiteLogo } from "~/components/SiteLogo";
import { ProductHuntBadge } from "~/components/home/ProductHuntBadge";
import { localeHref } from "~/config/localized-routes";
import { GA_ID, openConsentSettings } from "~/lib/consent";

// localeHref prefixes only the paths that actually have a translation, so the
// footer stops emitting /{locale}/friends (no such route — a 301 on every page)
// and /{locale}/terms (a 200 that canonicalizes straight back to /terms).
function getSecondaryLinkHref(locale: LocaleCode, link: SecondaryLink): string {
  if (link.external) return link.href;
  return localeHref(locale, link.href);
}

export function SiteFooter({ copy: copyProp }: { copy?: HomeCopy }) {
  const urlCopy = useHomeCopy();
  const copy = copyProp ?? urlCopy;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-surface/40">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr] [overflow-wrap:anywhere]">
          <div className="flex flex-col items-start gap-5 min-w-0 max-w-sm sm:col-span-3 lg:col-span-1">
            <SiteLogo className="h-6 w-auto opacity-80" />
            <p className="text-sm text-ink/55 leading-relaxed">
              {copy.footer.note}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <SocialButton
                href={DISCORD_INVITE_URL}
                label={copy.ui.joinDiscord}
                icon="discord"
              />
              <SocialButton
                href={REDDIT_COMMUNITY_URL}
                label={copy.ui.redditCommunity}
                icon="reddit"
              />
              <SocialButton
                href={X_PROFILE_URL}
                label={copy.ui.followOnX}
                icon="x"
              />
              <SocialButton
                href={THREADS_URL}
                label={copy.ui.followOnThreads}
                icon="threads"
              />
              <ProductHuntBadge alt={copy.ui.productHuntAlt} lazy />
            </div>
          </div>

          <FooterColumn
            label={copy.ui.productLabel}
            links={PRODUCT_LINKS}
            copy={copy}
          />
          <FooterColumn
            label={copy.ui.community}
            links={COMMUNITY_LINKS}
            copy={copy}
          />
          <FooterColumn
            label={copy.ui.resourcesLabel}
            links={[...COMPARISON_LINKS, ...LEGAL_LINKS]}
            copy={copy}
          />
        </div>

        <MoreApps copy={copy} />

        <div className="mt-10 pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-x-3 gap-y-1 text-xs text-ink/58">
            <span>
              © {year} {SITE_NAME}
            </span>
            <span className="hidden sm:inline text-ink/25" aria-hidden="true">
              ·
            </span>
            <span>
              {copy.ui.madeWithLoveAt}{" "}
              <a
                href={NINEVA_STUDIOS_URL}
                target="_blank"
                rel="noopener"
                className="text-ink/65 hover:text-ink/95 underline underline-offset-4 transition-colors"
              >
                {NINEVA_STUDIOS_NAME}
              </a>
            </span>
            {GA_ID ? (
              <>
                <span className="hidden sm:inline text-ink/25" aria-hidden="true">
                  ·
                </span>
                <button
                  type="button"
                  onClick={openConsentSettings}
                  className="text-ink/65 hover:text-ink/95 underline-offset-4 hover:underline transition-colors"
                >
                  {copy.ui.cookieSettings}
                </button>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  label,
  links,
  copy,
}: {
  label: string;
  links: SecondaryLink[];
  copy: HomeCopy;
}) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-[11px] uppercase tracking-[0.25em] text-ink/55 font-mono">
        {label}
      </p>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.uiKey}>
            <a
              href={getSecondaryLinkHref(copy.locale.code, link)}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="text-sm text-ink/65 hover:text-ink/95 transition-colors"
            >
              {/* Under a "Community" heading the Reddit link needs its full name. */}
              {link.uiKey === "community" ? copy.ui.redditCommunity : copy.ui[link.uiKey]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Our other sites. Plain followed links with the referrer kept (rel="noopener"
// only), so each site's analytics shows the visit as coming from here.
function MoreApps({ copy }: { copy: HomeCopy }) {
  return (
    <div className="mt-12 pt-8 border-t border-border-subtle">
      <p className="text-[11px] uppercase tracking-[0.25em] text-ink/55 font-mono">
        {copy.ui.moreAppsLabel}
      </p>
      <ul className="more-apps">
        {MORE_APPS.map((app) => (
          <li key={app.slug}>
            {/* Followed links to our own sites, so no noreferrer. */}
            <a
              href={app.url}
              target="_blank"
              rel="noopener"
              className="more-app"
              style={{ "--app": app.color } as React.CSSProperties}
            >
              {/* Browsers and Cloudflare keep the icons for days. Raise `v` when one changes. */}
              <img src={`/more-apps/${app.slug}.webp?v=2`} alt="" width={56} height={56} loading="lazy" decoding="async" className="more-app-icon" />
              <span className="more-app-text">
                <span className="more-app-name">
                  {app.name}
                  {app.comingSoon && <span className="more-app-soon">{copy.ui.moreAppsComingSoon}</span>}
                </span>
                <span className="more-app-desc">{copy.ui[app.uiKey]}</span>
                {app.platforms && <span className="more-app-platforms">{app.platforms}</span>}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialButton({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: "discord" | "reddit" | "x" | "threads";
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex items-center justify-center w-9 h-9 rounded-xl border border-ink/10 bg-ink/[0.06] text-ink/60 hover:text-ink/90 hover:border-ink/20 hover:bg-ink/10 transition-all"
    >
      {icon === "discord" ? (
        <DiscordGlyph />
      ) : icon === "reddit" ? (
        <RedditGlyph />
      ) : icon === "threads" ? (
        <ThreadsGlyph />
      ) : (
        <XGlyph />
      )}
    </a>
  );
}
