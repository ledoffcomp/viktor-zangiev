"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const LOCALE_LABELS: { code: Locale; label: string }[] = [
  { code: "ru", label: "RU" },
  { code: "en", label: "EN" },
  { code: "ja", label: "JP" },
];

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleLocaleChange = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    router.replace(pathname, { locale: nextLocale });
  };

  const navItems = [
    { href: "/#story", label: t("story") },
    { href: "/#media", label: t("media") },
    { href: "/#comic", label: t("comic") },
    { href: "/#editions", label: t("editions") },
    { href: "/#mission", label: t("mission") },
    { href: "/#booking", label: t("booking") },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#141312]/90 backdrop-blur-md border-b border-[var(--line-hairline)]"
            : "bg-gradient-to-b from-[#141312]/80 to-transparent border-b border-transparent"
        }`}
      >
        <div className="editorial-container flex h-18 items-center justify-between gap-6">
          <Link
            href="/"
            className="flex items-baseline gap-3 group shrink-0"
            onClick={() => setMenuOpen(false)}
          >
            <span className="font-mono-tabular text-[11px] tracking-[0.2em] text-[var(--accent-bronze)]">
              VZ
            </span>
            <span className="font-display text-lg md:text-xl tracking-[0.04em] text-[var(--text-chalk)] group-hover:text-[var(--accent-bronze)] transition-colors">
              {locale === "ja" ? "ビクトル・ザンギエフ" : locale === "en" ? "Viktor Zangiev" : "Виктор Зангиев"}
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center gap-7"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] hover:text-[var(--text-chalk)] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center gap-2 font-mono-tabular text-[11px] tracking-[0.14em]"
            >
              {LOCALE_LABELS.map((item, idx) => {
                const isActive = item.code === locale;
                return (
                  <div key={item.code} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleLocaleChange(item.code)}
                      aria-pressed={isActive}
                      className={`py-1 transition-colors cursor-pointer ${
                        isActive
                          ? "text-[var(--text-chalk)] border-b border-[var(--accent-bronze)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text-chalk)]"
                      }`}
                    >
                      {item.label}
                    </button>
                    {idx < LOCALE_LABELS.length - 1 && (
                      <span className="text-[var(--text-faint)]">/</span>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="xl:hidden p-2 text-[var(--text-chalk)] hover:text-[var(--accent-bronze)] transition-colors cursor-pointer"
            >
              {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Мобильное/планшетное меню */}
      <div
        className={`fixed inset-0 z-40 bg-[#141312] transition-all duration-500 xl:hidden ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="editorial-container flex flex-col justify-between h-full pt-28 pb-12">
          <nav className="flex flex-col divide-y divide-[var(--line-hairline)] border-y border-[var(--line-hairline)]">
            {navItems.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between py-5 group"
              >
                <span className="font-display text-3xl text-[var(--text-chalk)] group-hover:text-[var(--accent-bronze)] transition-colors">
                  {item.label}
                </span>
                <span className="font-mono-tabular text-xs text-[var(--accent-bronze)]">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-between text-[var(--text-muted)] font-mono-tabular text-xs tracking-[0.14em] uppercase">
            <span>Vladikavkaz · Tokyo</span>
            <Link
              href="/press-kit"
              onClick={() => setMenuOpen(false)}
              className="text-[var(--accent-bronze)] underline underline-offset-4"
            >
              Press Kit
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
