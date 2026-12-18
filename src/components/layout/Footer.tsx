"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer className="hairline-t bg-[var(--bg-primary)] pt-16 pb-10">
      <div className="editorial-container">
        <div className="editorial-grid pb-14 hairline-b">
          <div className="col-span-12 md:col-span-5 mb-10 md:mb-0">
            <p className="eyebrow mb-4">{t("eyebrow")}</p>
            <p className="font-display text-3xl md:text-4xl text-[var(--text-chalk)] leading-[1.15] max-w-md">
              {t("tagline")}
            </p>
          </div>

          <div className="col-span-6 md:col-span-3 flex flex-col gap-3">
            <p className="eyebrow mb-2">{t("navigation")}</p>
            <Link href="/#story" className="text-sm text-[var(--text-muted)] hover:text-[var(--text-chalk)] transition-colors">
              {nav("story")}
            </Link>
            <Link href="/#media" className="text-sm text-[var(--text-muted)] hover:text-[var(--text-chalk)] transition-colors">
              {nav("media")}
            </Link>
            <Link href="/#comic" className="text-sm text-[var(--text-muted)] hover:text-[var(--text-chalk)] transition-colors">
              {nav("comic")}
            </Link>
            <Link href="/#editions" className="text-sm text-[var(--text-muted)] hover:text-[var(--text-chalk)] transition-colors">
              {nav("editions")}
            </Link>
          </div>

          <div className="col-span-6 md:col-span-4 flex flex-col gap-3">
            <p className="eyebrow mb-2">{t("official")}</p>
            <Link href="/#mission" className="text-sm text-[var(--text-muted)] hover:text-[var(--text-chalk)] transition-colors">
              {nav("mission")}
            </Link>
            <Link href="/#booking" className="text-sm text-[var(--text-muted)] hover:text-[var(--text-chalk)] transition-colors">
              {nav("booking")}
            </Link>
            <Link href="/press-kit" className="text-sm text-[var(--accent-bronze)] hover:text-[var(--text-chalk)] transition-colors">
              {t("pressKit")}
            </Link>
            <p className="text-xs text-[var(--text-muted)] mt-3 leading-relaxed max-w-sm">
              {t("disclaimer")}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
          <span>{t("copyright")}</span>
          <span>186 CM · 110 KG · 1962 — 2026</span>
        </div>
      </div>
    </footer>
  );
}
