"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GooglePlayLogo, Globe } from "@phosphor-icons/react";
import { publicEnv } from "@/lib/env";
import { localizedPath, type Dictionary } from "@/lib/i18n";

interface FloatingNavProps {
  dict: Dictionary;
  isSubpage?: boolean;
}

export function FloatingNav({ dict, isSubpage = false }: FloatingNavProps) {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);

  const homeHref = localizedPath(dict.locale, "/");

  const getAlternatePath = (): string => {
    if (dict.locale === "id") {
      return pathname === "/" ? "/en" : `/en${pathname}`;
    }
    const stripped = pathname.replace(/^\/en(\/|$)/, "/");
    return stripped === "" ? "/" : stripped;
  };

  const altHref = getAlternatePath();

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const navLinks = isSubpage
    ? [
        { label: dict.nav.homeLabel, href: homeHref },
        {
          label: dict.footer.privacyLabel,
          href: localizedPath(dict.locale, "/privacy"),
        },
        {
          label: dict.footer.termsLabel,
          href: localizedPath(dict.locale, "/terms"),
        },
        {
          label: dict.footer.deletionLabel,
          href: localizedPath(dict.locale, "/account-deletion"),
        },
        {
          label: dict.footer.feedbackLabel,
          href: localizedPath(dict.locale, "/feedback"),
        },
      ]
    : dict.nav.items.map((item) => ({
        label: item.label,
        href: `${homeHref}${item.href}`,
      }));

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#0F766E] focus:px-3 focus:py-2 focus:text-[#FFFFFF] button-sm"
      >
        {dict.skipToContent}
      </a>

      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 pointer-events-none">
        <nav
          aria-label="Primary"
          className="pointer-events-auto flex w-full max-w-[960px] items-center justify-between gap-4 rounded-2xl border border-[#313131] bg-[#181818]/85 px-3 py-2 backdrop-blur-md md:w-fit md:gap-6"
        >
          <Link
            href={homeHref}
            aria-current={pathname === homeHref ? "page" : undefined}
            className="flex shrink-0 items-center gap-2 rounded-lg pr-1 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-85"
          >
            <Image
              src="/images/app-logo.png"
              alt={dict.brandName}
              width={28}
              height={28}
              className="h-7 w-7 rounded-lg"
              priority
            />
            <span className="title-3 text-[#FFFFFF]">{dict.brandName}</span>
          </Link>

          <ul className="hidden items-center gap-4 md:flex">
            {navLinks.map((item) => {
              const isCurrent = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`title-4 rounded-lg px-2 py-1 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isCurrent
                        ? "bg-[#272727] text-[#5EEAD4]"
                        : "text-[#C4C4C4] hover:text-[#FFFFFF]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={altHref}
              aria-label={dict.switchLanguageLabel}
              className="button-sm inline-flex items-center gap-1 rounded-lg border border-[#313131] bg-[#1F1F1F] px-2 py-2 text-[#C4C4C4] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#272727] hover:text-[#FFFFFF] active:scale-[0.98]"
            >
              <Globe size={16} weight="regular" aria-hidden="true" />
              <span>{dict.switchLanguageShort}</span>
            </Link>

            {!isSubpage && (
              <a
                href={publicEnv.NEXT_PUBLIC_PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary button-sm hidden sm:inline-flex"
              >
                <GooglePlayLogo size={16} weight="fill" aria-hidden="true" />
                <span>{dict.nav.ctaLabel}</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={
                menuOpen ? dict.nav.menuCloseLabel : dict.nav.menuOpenLabel
              }
              className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-[#313131] bg-[#1F1F1F] text-[#FFFFFF] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#272727] active:scale-[0.98] md:hidden"
            >
              <span className="relative block h-4 w-5">
                <span
                  className={`absolute left-0 top-1 block h-0.5 w-5 rounded-full bg-[#FFFFFF] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen ? "translate-y-1 rotate-45" : "translate-y-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-3 block h-0.5 w-5 rounded-full bg-[#FFFFFF] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen ? "-translate-y-1 -rotate-45" : "translate-y-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* B7 Full-height mobile menu panel with staggered link entrance */}
      <div
        id="mobile-nav-panel"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#000000]/95 px-6 pb-8 pt-24 backdrop-blur-xl transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-4">
          {navLinks.map((item, idx) => {
            const delay = Math.min(idx * 60, 400);
            const isCurrent = pathname === item.href;
            return (
              <li
                key={item.href}
                style={{
                  transitionDelay: menuOpen ? `${delay}ms` : "0ms",
                }}
                className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                <Link
                  href={item.href}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`heading-5 block rounded-xl border border-[#313131] px-4 py-3 transition-colors duration-300 ${
                    isCurrent
                      ? "bg-[#272727] text-[#5EEAD4]"
                      : "bg-[#181818] text-[#FFFFFF] hover:bg-[#1F1F1F]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div
          style={{ transitionDelay: menuOpen ? "300ms" : "0ms" }}
          className={`flex flex-col gap-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            menuOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          {!isSubpage && (
            <a
              href={publicEnv.NEXT_PUBLIC_PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="btn-primary button-md w-full"
            >
              <GooglePlayLogo size={20} weight="fill" aria-hidden="true" />
              <span>{dict.hero.primaryCta}</span>
            </a>
          )}
          <Link
            href={altHref}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            className="btn-secondary button-sm w-full"
          >
            <Globe size={18} weight="regular" aria-hidden="true" />
            <span>{dict.switchLanguageLabel}</span>
          </Link>
        </div>
      </div>
    </>
  );
}
