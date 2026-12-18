"use client";

import { useTranslations } from "next-intl";
import { FileText } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { InquiryForm } from "@/components/ui/InquiryForm";

interface Highlight {
  label: string;
  value: string;
}

export function BookingSection() {
  const t = useTranslations("booking");
  const highlights = t.raw("highlights") as Highlight[];

  return (
    <section
      id="booking"
      className="section-spacing hairline-t bg-[var(--bg-primary)]"
    >
      <div className="editorial-container">
        <div className="editorial-grid items-start">
          <div className="col-span-12 lg:col-span-5 mb-12 lg:mb-0">
            <p className="eyebrow mb-4">{t("eyebrow")}</p>
            <SplitHeading
              text={t("title")}
              className="font-display font-light text-[clamp(2.4rem,4.8vw,4.3rem)] leading-[1.05] text-[var(--text-chalk)]"
            />
            <p className="mt-6 text-[15px] leading-[1.78] text-[var(--text-muted)] max-w-md">
              {t("lead")}
            </p>

            <div className="mt-10 border-t border-[var(--line-hairline)] divide-y divide-[var(--line-hairline)]">
              {highlights.map((item) => (
                <div key={item.label} className="py-4">
                  <span className="block font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[var(--accent-bronze)] mb-1">
                    {item.label}
                  </span>
                  <span className="text-sm text-[var(--text-chalk)]/88">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <MagneticButton>
                <Link href="/press-kit" className="editorial-btn">
                  <FileText size={15} strokeWidth={1.5} />
                  <span>{t("pressKitCta")}</span>
                </Link>
              </MagneticButton>
              <p className="mt-3 text-xs text-[var(--text-muted)] max-w-sm leading-relaxed">
                {t("pressKitNote")}
              </p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
