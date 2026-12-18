"use client";

import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { EditorialPlaceholder } from "@/components/ui/EditorialPlaceholder";
import { dispatchInquiryCategory } from "@/components/ui/InquiryForm";

export function CameoMerchSection() {
  const t = useTranslations("editions");

  const cameoDetails = t.raw("cameo.details") as string[];
  const merchDetails = t.raw("merch.details") as string[];

  return (
    <section
      id="editions"
      className="section-spacing hairline-t bg-[var(--bg-elevated)]/35"
    >
      <div className="editorial-container">
        <div className="editorial-grid mb-16 lg:mb-24 items-end">
          <div className="col-span-12 lg:col-span-8">
            <p className="eyebrow mb-4">{t("eyebrow")}</p>
            <SplitHeading
              text={t("title")}
              className="font-display font-light text-[clamp(2.5rem,5.2vw,4.6rem)] leading-[1.04] text-[var(--text-chalk)]"
            />
          </div>
          <div className="col-span-12 lg:col-span-4 mt-5 lg:mt-0">
            <p className="text-sm md:text-[15px] leading-relaxed text-[var(--text-muted)]">
              {t("lead")}
            </p>
          </div>
        </div>

        {/* Асимметричный разворот 1: Cameo & Автографы */}
        <div className="editorial-grid items-center mb-24 lg:mb-32">
          <div className="col-span-12 lg:col-span-6 mb-10 lg:mb-0" data-cursor="watch">
            <MaskReveal>
              <EditorialPlaceholder
                indexLabel={t("cameo.frameLabel")}
                caption={t("cameo.frameCaption")}
                src="/media/editions-signed-poster.jpg"
                objectPosition="center 15%"
                aspectClass="aspect-square"
                tone="bronze"
              />
            </MaskReveal>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <p className="eyebrow mb-4">{t("cameo.tag")}</p>
            <h3 className="font-display text-3xl md:text-5xl text-[var(--text-chalk)] leading-[1.08] mb-6">
              {t("cameo.title")}
            </h3>
            <p className="text-[15px] leading-[1.78] text-[var(--text-chalk)]/80 mb-7">
              {t("cameo.description")}
            </p>
            <ul className="border-t border-[var(--line-hairline)] divide-y divide-[var(--line-hairline)] mb-9">
              {cameoDetails.map((item) => (
                <li
                  key={item}
                  className="py-3.5 text-sm text-[var(--text-muted)] flex items-baseline gap-3"
                >
                  <span className="h-1.5 w-1.5 bg-[var(--accent-terracotta)] shrink-0 translate-y-[-1px]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <MagneticButton>
              <a
                href="#booking"
                onClick={() => dispatchInquiryCategory("cameo")}
                className="editorial-btn editorial-btn--solid"
              >
                <span>{t("cameo.cta")}</span>
                <ArrowRight size={15} strokeWidth={1.6} />
              </a>
            </MagneticButton>
          </div>
        </div>

        {/* Асимметричный разворот 2: Архивная коллекция мерча */}
        <div className="editorial-grid items-center">
          <div className="col-span-12 lg:col-span-5 order-2 lg:order-1">
            <p className="eyebrow mb-4">{t("merch.tag")}</p>
            <h3 className="font-display text-3xl md:text-5xl text-[var(--text-chalk)] leading-[1.08] mb-6">
              {t("merch.title")}
            </h3>
            <p className="text-[15px] leading-[1.78] text-[var(--text-chalk)]/80 mb-7">
              {t("merch.description")}
            </p>
            <ul className="border-t border-[var(--line-hairline)] divide-y divide-[var(--line-hairline)] mb-9">
              {merchDetails.map((item) => (
                <li
                  key={item}
                  className="py-3.5 text-sm text-[var(--text-muted)] flex items-baseline gap-3"
                >
                  <span className="h-1.5 w-1.5 bg-[var(--accent-bronze)] shrink-0 translate-y-[-1px]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <MagneticButton>
              <a
                href="#booking"
                onClick={() => dispatchInquiryCategory("sponsorship")}
                className="editorial-btn"
              >
                <span>{t("merch.cta")}</span>
                <ArrowRight size={15} strokeWidth={1.6} />
              </a>
            </MagneticButton>
          </div>

          <div
            className="col-span-12 lg:col-span-6 lg:col-start-7 order-1 lg:order-2 mb-10 lg:mb-0"
            data-cursor="watch"
          >
            <MaskReveal delay={0.1}>
              <EditorialPlaceholder
                indexLabel={t("merch.frameLabel")}
                caption={t("merch.frameCaption")}
                src="/media/editions-merch-lookbook.jpg"
                objectPosition="center 35%"
                aspectClass="aspect-[16/10]"
                tone="mat"
              />
            </MaskReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
