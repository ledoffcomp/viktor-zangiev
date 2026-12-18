"use client";

import { useTranslations } from "next-intl";
import { ArrowDownRight } from "lucide-react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { EditorialPlaceholder } from "@/components/ui/EditorialPlaceholder";

export function HeroSection() {
  const t = useTranslations("hero");
  const rootT = useTranslations();

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[var(--bg-primary)] pt-28 pb-10 md:pt-32 md:pb-14"
    >
      {/* Фоновый документальный кадр + кинематографичная виньетка */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 md:left-[28%] opacity-85">
          <EditorialPlaceholder
            indexLabel={t("frameLabel")}
            caption={t("frameCaption")}
            src="/media/hero-portrait.png"
            objectPosition="center 12%"
            minimalOverlay
            aspectClass="w-full h-full border-0"
            tone="mat"
          />
        </div>
        <div className="hero-vignette absolute inset-0" />
      </div>

      {/* Верхний акцент */}
      <div className="editorial-container relative z-10 flex items-center justify-between pt-2">
        <p className="eyebrow max-w-xl leading-relaxed">{t("eyebrow")}</p>
        <span className="ja-vertical-marker" aria-hidden="true">
          伝説の原型
        </span>
      </div>

      {/* Основной асимметричный журнальный блок */}
      <div className="editorial-container relative z-10 my-auto py-12 md:py-16">
        <div className="editorial-grid items-end">
          <div className="col-span-12 lg:col-span-9">
            <SplitHeading
              as="h1"
              immediate
              text={t("title")}
              className="font-display font-light text-[clamp(3.3rem,9.2vw,8.6rem)] leading-[0.94] tracking-[-0.025em] text-[var(--text-chalk)]"
            />
            <p className="mt-7 md:mt-9 max-w-xl text-base md:text-xl font-light leading-relaxed text-[var(--text-chalk)]/85">
              {t("subtitle")}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <a href="#story" className="editorial-btn editorial-btn--solid">
                  <span>{t("ctaPrimary")}</span>
                  <ArrowDownRight size={15} strokeWidth={1.6} />
                </a>
              </MagneticButton>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-3 mt-12 lg:mt-0 lg:text-right">
            <blockquote className="font-display italic text-lg md:text-xl leading-snug text-[var(--text-muted)] border-l lg:border-l-0 lg:border-r border-[var(--line-bronze)] pl-4 lg:pl-0 lg:pr-4">
              {rootT("quote")}
            </blockquote>
          </div>
        </div>
      </div>

      {/* Нижняя моноширинная строка характеристик */}
      <div className="editorial-container relative z-10">
        <div className="hairline-t pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
          <span>{t("stats")}</span>
          <span className="text-[var(--accent-bronze)]">ARCHIVE · 1962 — 2026</span>
        </div>
      </div>
    </section>
  );
}
