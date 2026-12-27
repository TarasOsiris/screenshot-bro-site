import { DownloadIcon } from "~/components/home/small-icons";
import { useEffect, useState } from "react";

import { NavLink } from "~/components/NavLink";
import { buttonClass } from "~/components/ui/Button";
import { SiteLogo } from "~/components/SiteLogo";
import { ThemeToggle, themeLabel } from "~/components/ThemeToggle";
import { NAV_BAR_LINKS, type SecondaryLink } from "~/config/site";
import {
  downloadPageUrl,
  LOCALES,
  localizedPath,
  stripLocale,
  type HomeCopy,
  type LocaleCode,
} from "~/config/localization";
import { hasTranslations, localeHref } from "~/config/localized-routes";
import { useHomeCopy } from "~/config/home-copy";

type SiteNavProps = {
  copy?: HomeCopy;
  href?: string;
  showSectionAnchors?: boolean;
  showLocaleSwitcher?: boolean;
};

function getSecondaryLinkHref(locale: LocaleCode, link: SecondaryLink): string {
  if (link.external) return link.href;
  return localeHref(locale, link.href);
}

// Where the language switcher should send the visitor. Untranslated pages
// (terms, changelog, the /vs comparisons, the docs) have no counterpart to
// switch to — offer the localized home rather than a locale-prefixed URL that
// serves the same English text and canonicalizes back to where they already are.
function localeSwitchTarget(targetLocale: LocaleCode): string {
  const cleanPath = stripLocale(window.location.pathname);
  return localizedPath(targetLocale, hasTranslations(cleanPath) ? cleanPath : "/");
}

export function SiteNav({
  copy: copyProp,
  href,
  showSectionAnchors = true,
  showLocaleSwitcher = true,
}: SiteNavProps) {
  const urlCopy = useHomeCopy();
  const copy = copyProp ?? urlCopy;
  const ctaHref = href ?? downloadPageUrl(copy.locale.code);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 1160px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const homeHref = localizedPath(copy.locale.code);
  const sectionAnchors = showSectionAnchors ? copy.navItems : [];

  return (
    <nav
      aria-label="Main navigation"
      className="site-nav fixed top-0 inset-x-0 z-40 border-b border-border-subtle bg-surface-raised/90 backdrop-blur-2xl"
    >
      <div className="nav-bar max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-2">
        <a
          href={homeHref}
          aria-label={copy.ui.homeLabel}
          className="flex items-center min-w-0 rounded-md"
        >
          <SiteLogo className="h-5 min-[375px]:h-6 sm:h-7 w-auto object-contain" />
        </a>

        {/* Section anchors stay out of the bar and live in the drawer instead —
            six product links plus the language picker and the CTA is already
            as much as this row can carry without the CTA getting lost. The
            longest languages need the 1160 px breakpoint. */}
        <div className="hidden min-[1160px]:flex items-center gap-4 xl:gap-7 whitespace-nowrap">
          {NAV_BAR_LINKS.map((link) => (
            <NavLink
              key={link.uiKey}
              item={{
                label: copy.ui[link.uiKey],
                href: getSecondaryLinkHref(copy.locale.code, link),
              }}
            />
          ))}
        </div>

        <div className="flex items-center gap-1 sm:gap-3">
          <ThemeToggle locale={copy.locale.code} className="size-[44px]" />

          {showLocaleSwitcher ? (
            <>
              <label className="sr-only" htmlFor="locale-switcher">
                {copy.ui.language}
              </label>
              <div className="locale-picker relative hidden sm:block h-11 w-11 rounded-xl border border-ink/10 bg-ink/[0.06] transition-all hover:border-ink/20 hover:bg-ink/10 focus-within:border-accent/60">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs font-semibold uppercase tracking-wide text-ink/70"
                >
                  {copy.locale.code}
                </span>
                <select
                  id="locale-switcher"
                  aria-label={copy.ui.language}
                  value={copy.locale.code}
                  onChange={(event) => {
                    const targetLocale = event.currentTarget.value as LocaleCode;
                    window.location.href = localeSwitchTarget(targetLocale);
                  }}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                >
                  {LOCALES.map((locale) => (
                    <option key={locale.code} value={locale.code}>
                      {locale.nativeLabel}
                    </option>
                  ))}
                </select>
              </div>
            </>
          ) : null}

          <a
            href={ctaHref}
            className="nav-cta inline-flex min-h-[44px] min-w-[44px] shrink-0 justify-center items-center gap-2 md:px-5 text-sm transition-opacity hover:opacity-85"
          >
            <DownloadIcon />
            <span className="sr-only md:not-sr-only">{copy.primaryCtaLabel}</span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? copy.ui.closeMenu : copy.ui.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
            className="min-[1160px]:hidden flex items-center justify-center size-[44px] rounded-xl border border-ink/10 bg-ink/[0.06] text-ink/80 hover:text-ink hover:border-ink/20 hover:bg-ink/10 transition-all"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        copy={copy}
        ctaHref={ctaHref}
        sectionAnchors={sectionAnchors}
        showLocaleSwitcher={showLocaleSwitcher}
      />
    </nav>
  );
}

function MobileMenu({
  open,
  onClose,
  copy,
  ctaHref,
  sectionAnchors,
  showLocaleSwitcher,
}: {
  open: boolean;
  onClose: () => void;
  copy: HomeCopy;
  ctaHref: string;
  sectionAnchors: HomeCopy["navItems"];
  showLocaleSwitcher: boolean;
}) {
  return (
    <div
      id="mobile-nav"
      hidden={!open}
      className="min-[1160px]:hidden fixed inset-x-0 top-16 sm:top-18 z-30 overflow-y-auto bg-surface border-t border-border-subtle h-[calc(100dvh-4rem)] sm:h-[calc(100dvh-4.5rem)]"
    >
      <div className="px-6 py-8 flex flex-col gap-8">
        {sectionAnchors.length > 0 ? (
          <MobileLinkGroup label={copy.ui.sectionsLabel}>
            {sectionAnchors.map((item) => (
              <MobileLink
                key={item.href}
                href={item.href}
                onClick={onClose}
                label={item.label}
              />
            ))}
          </MobileLinkGroup>
        ) : null}

        <MobileLinkGroup label={copy.ui.productLabel}>
          {NAV_BAR_LINKS.map((link) => (
            <MobileLink
              key={link.uiKey}
              href={getSecondaryLinkHref(copy.locale.code, link)}
              onClick={onClose}
              label={copy.ui[link.uiKey]}
            />
          ))}
        </MobileLinkGroup>

        {showLocaleSwitcher ? (
          <MobileLinkGroup label={copy.ui.language}>
            <select
              aria-label={copy.ui.language}
              value={copy.locale.code}
              onChange={(event) => {
                const targetLocale = event.currentTarget.value as LocaleCode;
                window.location.href = localeSwitchTarget(targetLocale);
              }}
              className="w-full h-11 rounded-xl border border-ink/10 bg-ink/[0.06] px-3 text-sm font-medium text-ink/80 outline-none transition-all focus:border-accent/60"
            >
              {LOCALES.map((locale) => (
                <option key={locale.code} value={locale.code}>
                  {locale.nativeLabel}
                </option>
              ))}
            </select>
          </MobileLinkGroup>
        ) : null}

        <MobileLinkGroup label={themeLabel(copy.locale.code)}>
          <ThemeToggle
            locale={copy.locale.code}
            className="h-11 w-full gap-2.5 text-sm font-medium"
            showLabel
          />
        </MobileLinkGroup>

        <a
          href={ctaHref}
          onClick={onClose}
          className={buttonClass("primary", "md")}
        >
          <DownloadIcon />
          {copy.primaryCtaLabel}
        </a>
      </div>
    </div>
  );
}

function MobileLinkGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[11px] uppercase tracking-[0.25em] text-ink/55 font-mono">
        {label}
      </p>
      <div className="flex flex-col gap-1">{children}</div>
    </div>
  );
}

function MobileLink({
  href,
  label,
  onClick,
  external,
}: {
  href: string;
  label: string;
  onClick: () => void;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="text-base text-ink/85 hover:text-ink py-2 transition-colors"
    >
      {label}
    </a>
  );
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  );
}

// Re-export so other components can reuse the link list ordering.
export type { SecondaryLink };
