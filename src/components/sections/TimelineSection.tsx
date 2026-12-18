"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TIMELINE_CHAPTERS } from "@/data/timeline";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { EditorialPlaceholder } from "@/components/ui/EditorialPlaceholder";

gsap.registerPlugin(ScrollTrigger);

export function TimelineSection() {
  const t = useTranslations("timeline");
  const sectionRef = useRef<HTMLElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const pinned = pinnedRef.current;
    const content = contentRef.current;
    if (!section || !pinned || !content) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: content,
        start: "top 120px",
        end: "bottom 72%",
        pin: pinned,
        pinSpacing: false,
      });

      const items = content.querySelectorAll<HTMLElement>("[data-chapter-index]");
      const itemTriggers = Array.from(items).map((item, idx) =>
        ScrollTrigger.create({
          trigger: item,
          start: "top 52%",
          end: "bottom 52%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        })
      );

      return () => {
        trigger.kill();
        itemTriggers.forEach((tr) => tr.kill());
      };
    });

    return () => mm.revert();
  }, []);

  const activeChapter = TIMELINE_CHAPTERS[activeIndex] ?? TIMELINE_CHAPTERS[0];

  return (
    <section
      id="story"
      ref={sectionRef}
      className="section-spacing hairline-t bg-[var(--bg-primary)]"
    >
      <div className="editorial-container">
        {/* Заголовок главы */}
        <div className="editorial-grid mb-16 lg:mb-24 items-end">
          <div className="col-span-12 lg:col-span-8">
            <p className="eyebrow mb-4">{t("eyebrow")}</p>
            <SplitHeading
              text={t("title")}
              className="font-display font-light text-[clamp(2.5rem,5.4vw,4.8rem)] leading-[1.03] text-[var(--text-chalk)]"
            />
          </div>
          <div className="col-span-12 lg:col-span-4 mt-5 lg:mt-0 flex items-start justify-between gap-6">
            <p className="text-sm md:text-[15px] leading-relaxed text-[var(--text-muted)]">
              {t("lead")}
            </p>
            <span className="ja-vertical-marker shrink-0" aria-hidden="true">
              {t("verticalMarker")}
            </span>
          </div>
        </div>

        {/* Асимметричная сетка: левые 4 кол. (pinned) + правые 7 кол. (offset 1) */}
        <div className="editorial-grid items-start">
          <div className="col-span-12 lg:col-span-4 mb-12 lg:mb-0">
            <div ref={pinnedRef} className="lg:pt-2">
              <div className="border-t border-[var(--line-bronze)] pt-6">
                <div className="flex items-center justify-between font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[var(--accent-bronze)] mb-5">
                  <span>
                    {t("activeChapterLabel")} {activeChapter.index} / 06
                  </span>
                  <span>{activeChapter.stats}</span>
                </div>

                <div className="font-display font-light text-[clamp(2.8rem,5vw,4.7rem)] leading-none tracking-[-0.02em] text-[var(--text-chalk)] transition-all duration-500">
                  {activeChapter.yearDisplay}
                </div>

                <h3 className="mt-4 font-display text-2xl md:text-3xl text-[var(--text-chalk)]/90 leading-tight">
                  {t(`chapters.${activeChapter.id}.title`)}
                </h3>

                <p className="mt-2 font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  {t(`chapters.${activeChapter.id}.location`)}
                </p>

                {/* Индикаторы прогресса по 6 главам */}
                <div className="mt-8 hidden lg:flex flex-col gap-2">
                  {TIMELINE_CHAPTERS.map((chapter, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <a
                        key={chapter.id}
                        href={`#chapter-${chapter.id}`}
                        className={`flex items-center gap-4 py-1.5 font-mono-tabular text-[11px] tracking-[0.14em] transition-colors ${
                          active
                            ? "text-[var(--text-chalk)]"
                            : "text-[var(--text-faint)] hover:text-[var(--text-muted)]"
                        }`}
                      >
                        <span
                          className={`h-px transition-all duration-500 ${
                            active
                              ? "w-8 bg-[var(--accent-terracotta)]"
                              : "w-3 bg-[var(--line-hairline)]"
                          }`}
                        />
                        <span>{chapter.yearDisplay}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div
            ref={contentRef}
            className="col-span-12 lg:col-span-7 lg:col-start-6 flex flex-col gap-20 lg:gap-28"
          >
            {TIMELINE_CHAPTERS.map((chapter, idx) => (
              <article
                key={chapter.id}
                id={`chapter-${chapter.id}`}
                data-chapter-index={idx}
                className="border-t border-[var(--line-hairline)] pt-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
                  <span className="font-mono-tabular text-xs uppercase tracking-[0.18em] text-[var(--accent-bronze)]">
                    {chapter.index} · {chapter.yearDisplay}
                  </span>
                  <span className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {t(`chapters.${chapter.id}.location`)}
                  </span>
                </div>

                <h3 className="font-display text-3xl md:text-4xl text-[var(--text-chalk)] leading-[1.12] mb-5">
                  {t(`chapters.${chapter.id}.title`)}
                </h3>

                <p className="text-[15px] md:text-[16px] leading-[1.78] text-[var(--text-chalk)]/80 max-w-2xl mb-6">
                  {t(`chapters.${chapter.id}.body`)}
                </p>

                <p className="font-mono-tabular text-xs text-[var(--accent-bronze)] border-l border-[var(--line-bronze)] pl-4 mb-8">
                  {t(`chapters.${chapter.id}.fact`)}
                </p>

                <div data-cursor="watch">
                  <MaskReveal>
                    <EditorialPlaceholder
                      indexLabel={`ARCHIVE · ${chapter.index}`}
                      caption={t(`chapters.${chapter.id}.frameCaption`)}
                      assetHint={chapter.assetHint}
                      aspectClass="aspect-[16/10]"
                      tone={chapter.tone}
                      watermark={chapter.yearDisplay.split("–")[0]}
                    />
                  </MaskReveal>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
