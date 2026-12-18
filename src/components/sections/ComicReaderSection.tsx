"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { COMIC_EPISODES } from "@/data/comicEpisodes";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { EditorialPlaceholder } from "@/components/ui/EditorialPlaceholder";
import { dispatchInquiryCategory } from "@/components/ui/InquiryForm";

gsap.registerPlugin(ScrollTrigger);

export function ComicReaderSection() {
  const t = useTranslations("comic");
  const wrapperRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const getScrollAmount = () => {
        const overflow = track.scrollWidth - wrapper.clientWidth + 96;
        return Math.max(0, overflow);
      };

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: () => `+=${Math.max(900, getScrollAmount() * 1.15)}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="comic"
      ref={wrapperRef}
      className="hairline-t bg-[var(--bg-primary)] py-20 lg:py-0 lg:min-h-[100svh] lg:flex lg:flex-col lg:justify-center overflow-hidden"
    >
      <div className="editorial-container mb-10 lg:mb-12">
        <div className="editorial-grid items-end">
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow mb-3">{t("eyebrow")}</p>
            <SplitHeading
              text={t("title")}
              className="font-display font-light text-[clamp(2.4rem,4.8vw,4.3rem)] leading-[1.04] text-[var(--text-chalk)]"
            />
          </div>
          <div className="col-span-12 lg:col-span-5 mt-4 lg:mt-0 flex flex-col lg:items-end gap-3">
            <p className="text-sm text-[var(--text-muted)] max-w-md lg:text-right leading-relaxed">
              {t("lead")}
            </p>
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[var(--accent-bronze)]">
              {t("dragHint")}
            </span>
          </div>
        </div>
      </div>

      {/* Горизонтальный трек: на десктопе пиннинг GSAP, на мобильных свайп-слайдер */}
      <div className="w-full overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory lg:snap-none">
        <div
          ref={trackRef}
          className="flex gap-6 md:gap-8 px-5 sm:px-8 lg:px-[var(--gutter)] pb-4 lg:pb-0 w-max will-change-transform"
        >
          {COMIC_EPISODES.map((ep) => (
            <article
              key={ep.id}
              className="w-[82vw] sm:w-[340px] lg:w-[360px] xl:w-[390px] shrink-0 snap-center flex flex-col border border-[var(--line-hairline)] bg-[var(--bg-elevated)]/70 p-4 md:p-5"
            >
              <div className="flex items-center justify-between font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[var(--accent-bronze)] mb-3">
                <span>{ep.episode}</span>
                <span>{ep.year}</span>
              </div>

              <div data-cursor="watch">
                <EditorialPlaceholder
                  indexLabel={ep.episode}
                  caption={t(`episodes.${ep.id}.frameCaption`)}
                  assetHint={ep.assetHint}
                  aspectClass="aspect-[4/3]"
                  tone={ep.tone}
                />
              </div>

              <h3 className="mt-5 font-display text-2xl text-[var(--text-chalk)] leading-tight">
                {t(`episodes.${ep.id}.title`)}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {t(`episodes.${ep.id}.text`)}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="editorial-container mt-10 lg:mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[var(--text-muted)] max-w-md">{t("ctaSub")}</p>
        <a
          href="#booking"
          onClick={() => dispatchInquiryCategory("sponsorship")}
          className="editorial-btn shrink-0"
        >
          <span>{t("cta")}</span>
        </a>
      </div>
    </section>
  );
}
