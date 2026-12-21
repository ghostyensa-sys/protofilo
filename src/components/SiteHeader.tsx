"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

const navItems = ["about", "services", "tools", "work", "contact"] as const;
type NavId = (typeof navItems)[number];

export function SiteHeader({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activePath, setActivePath] = useState<{
    path: string;
    id: NavId | null;
  }>({ path: "", id: null });
  const open = openPath === pathname;
  const onHome = pathname.replace(/\/$/, "") === `/${locale}`;
  const onCase = pathname.startsWith(`/${locale}/work`);
  const current: NavId | null = onCase
    ? "work"
    : onHome && activePath.path === pathname
      ? activePath.id
      : null;
  const overHero = onHome && !scrolled;

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenPath(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > Math.min(window.innerHeight * 0.72, 640));
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const nodes = navItems
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.boundingClientRect.top);
          } else {
            visible.delete(entry.target.id);
          }
        }
        const next = [...visible.entries()].sort((a, b) => a[1] - b[1])[0];
        const id = navItems.find((item) => item === next?.[0]) ?? null;
        setActivePath({ path: pathname, id });
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.2, 0.6] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [onHome, pathname]);

  function sectionHref(id: string) {
    return onHome ? `#${id}` : `/${locale}/#${id}`;
  }

  const links = navItems.map((id) => ({
    id,
    href: sectionHref(id),
    label: dictionary.nav[id],
  }));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        overHero
          ? "hero-on-dark border-b border-transparent bg-transparent"
          : "border-b border-[var(--ink)]/10 bg-[var(--paper)]/80 backdrop-blur-xl supports-[backdrop-filter]:bg-[var(--paper)]/70"
      }`}
    >
      <div className="frame flex h-14 items-center justify-between gap-3 sm:gap-4">
        <Link
          href={`/${locale}`}
          className={`font-display min-w-0 shrink truncate text-[1.05rem] transition sm:text-lg ${
            overHero
              ? "text-[#f8fafc] hover:text-[var(--crimson-hot)]"
              : "text-[var(--ink)] hover:text-[var(--accent-deep)]"
          }`}
        >
          {dictionary.nav.brand}
        </Link>
        <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
          <nav
            aria-label={dictionary.nav.menu}
            className="hidden items-center gap-5 text-sm md:flex lg:gap-6"
          >
            {links.map((link) => (
              <a
                key={link.id}
                href={link.href}
                aria-current={current === link.id ? "true" : undefined}
                className={`group relative py-1 transition ${
                  overHero
                    ? current === link.id
                      ? "text-[#f8fafc]"
                      : "text-[#a1a1aa] hover:text-[#f8fafc]"
                    : current === link.id
                      ? "text-[var(--accent-deep)]"
                      : "text-[var(--ink-soft)] hover:text-[var(--accent-deep)]"
                }`}
              >
                {link.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[var(--crimson)] transition-transform duration-300 group-hover:scale-x-100 ${
                    current === link.id ? "scale-x-100" : ""
                  } ${locale === "ar" ? "origin-right" : ""}`}
                />
              </a>
            ))}
          </nav>
          <LocaleSwitcher
            locale={locale}
            labels={dictionary.lang}
            onDark={overHero}
          />
          <ThemeToggle labels={dictionary.theme} />
          <a
            href={sectionHref("contact")}
            className={`btn-pill hidden sm:inline-flex ${
              overHero ? "border-[var(--crimson)] text-[var(--crimson-hot)]" : ""
            }`}
          >
            {dictionary.nav.cta}
          </a>
          <button
            type="button"
            className="btn btn-icon md:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? dictionary.nav.close : dictionary.nav.menu}
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {open ? (
        <nav
          id="site-menu"
          aria-label={dictionary.nav.menu}
          className="border-t border-[var(--ink)]/10 bg-[var(--paper)] md:hidden"
        >
          <div className="frame flex flex-col py-2">
            {links.map((link) => (
              <a
                key={link.id}
                href={link.href}
                aria-current={current === link.id ? "true" : undefined}
                onClick={() => setOpenPath(null)}
                className={`py-3 text-base ${
                  current === link.id
                    ? "text-[var(--accent-deep)]"
                    : "text-[var(--ink)] hover:text-[var(--accent-deep)]"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={sectionHref("contact")}
              onClick={() => setOpenPath(null)}
              className="btn btn-primary mt-2 mb-3 w-full"
            >
              {dictionary.nav.cta}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
