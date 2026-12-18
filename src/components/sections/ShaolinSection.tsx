"use client";

import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { ChalkDustCanvas } from "@/components/canvas/ChalkDustCanvas";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { EditorialPlaceholder } from "@/components/ui/EditorialPlaceholder";
import { dispatchInquiryCategory } from "@/components/ui/InquiryForm";

interface Pillar {
  value: string;
  label: string;
}

export function ShaolinSection() {
  const t = useTranslations("mission");
  const pillars = t.raw("pillars") as Pillar[];

  return (
    <section
      id="mission"
      className="relative section-spacing hairline-t bg-[var(--bg-mat)]/55 overflow-hidden"
    >
      {/* Пыльца борцовской магнезии на HTML5 2D Canvas */}
      <ChalkDustCanvas />

      <div className="editorial-container relative z-10">
        <div className="editorial-grid mb-14 lg:mb-20 items-end">
          <div className="col-span-12 lg:col-span-8">
            <p className="eyebrow mb-4">{t("eyebrow")}</p>
            <SplitHeading
              text={t("title")}
              className="font-display font-light text-[clamp(2.8rem,6.2vw,5.6rem)] leading-[1.0] text-[var(--text-chalk)]"
            />
          </div>
          <div className="col-span-12 lg:col-span-4 mt-5 lg:mt-0">
            <p className="text-sm md:text-[15px] leading-relaxed text-[var(--text-chalk)]/75">
              {t("lead")}
            </p>
          </div>
        </div>

        <div className="mb-16 lg:mb-20" data-cursor="watch">
          <MaskReveal>
            <EditorialPlaceholder
              indexLabel={t("frameLabel")}
              caption={t("frameCaption")}
              src="/media/mission-hall-wide.jpg"
              objectPosition="center 26%"
              aspectClass="aspect-[16/9] md:aspect-[21/9]"
              tone="mountain"
            />
          </MaskReveal>
        </div>

        <div className="editorial-grid items-start">
          <div className="col-span-12 lg:col-span-6 flex flex-col gap-6">
            {(t.raw("paragraphs") as string[]).map((p) => (
              <p
                key={p.slice(0, 24)}
                className="text-[15px] md:text-[17px] leading-[1.82] text-[var(--text-chalk)]/85 max-w-2xl"
              >
                {p}
              </p>
            ))}

            <div className="mt-4">
              <MagneticButton>
                <a
                  href="#booking"
                  onClick={() => dispatchInquiryCategory("foundation")}
                  className="editorial-btn editorial-btn--solid"
                >
                  <span>{t("cta")}</span>
                  <ArrowRight size={15} strokeWidth={1.6} />
                </a>
              </MagneticButton>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8 mt-12 lg:mt-0 border-t border-[var(--line-bronze)] divide-y divide-[var(--line-hairline)]">
            {pillars.map((pillar) => (
              <div
                key={pillar.label}
                className="flex items-baseline justify-between gap-6 py-6"
              >
                <span className="font-display font-light text-4xl md:text-5xl text-[var(--accent-bronze)] leading-none shrink-0">
                  {pillar.value}
                </span>
                <span className="text-sm text-[var(--text-chalk)]/80 text-right max-w-[24ch] leading-snug">
                  {pillar.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
