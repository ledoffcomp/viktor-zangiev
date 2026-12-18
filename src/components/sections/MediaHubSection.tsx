"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { PODCAST_ITEMS } from "@/data/podcasts";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { EditorialPlaceholder } from "@/components/ui/EditorialPlaceholder";

export function MediaHubSection() {
  const t = useTranslations("media");
  const [hoveredId, setHoveredId] = useState<string>(PODCAST_ITEMS[0].id);

  const activeItem =
    PODCAST_ITEMS.find((item) => item.id === hoveredId) ?? PODCAST_ITEMS[0];

  return (
    <section
      id="media"
      className="section-spacing hairline-t bg-[var(--bg-elevated)]/45"
    >
      <div className="editorial-container">
        <div className="editorial-grid mb-14 lg:mb-20 items-end">
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow mb-4">{t("eyebrow")}</p>
            <SplitHeading
              text={t("title")}
              className="font-display font-light text-[clamp(2.5rem,5.2vw,4.6rem)] leading-[1.04] text-[var(--text-chalk)]"
            />
          </div>
          <div className="col-span-12 lg:col-span-5 mt-5 lg:mt-0">
            <p className="text-sm md:text-[15px] leading-relaxed text-[var(--text-muted)] max-w-md lg:ml-auto">
              {t("lead")}
            </p>
          </div>
        </div>

        <div className="editorial-grid items-start">
          {/* Редакционный список интервью */}
          <div className="col-span-12 lg:col-span-7 border-t border-[var(--line-hairline)]">
            {PODCAST_ITEMS.map((item) => {
              const isActive = item.id === activeItem.id;
              const content = (
                <div
                  className={`group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-7 border-b border-[var(--line-hairline)] transition-colors duration-300 ${
                    isActive ? "border-b-[var(--line-bronze)]" : ""
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono-tabular text-xs text-[var(--accent-bronze)] shrink-0">
                      {item.index}
                    </span>
                    <div>
                      <h3
                        className={`font-display text-2xl md:text-3xl leading-tight transition-colors duration-300 ${
                          isActive
                            ? "text-[var(--text-chalk)]"
                            : "text-[var(--text-chalk)]/75 group-hover:text-[var(--text-chalk)]"
                        }`}
                      >
                        {t(`items.${item.id}.title`)}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--text-muted)] max-w-lg leading-relaxed">
                        {t(`items.${item.id}.subtitle`)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 pl-9 sm:pl-0 shrink-0">
                    <span className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      {item.year}
                    </span>
                    {item.url ? (
                      <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[var(--accent-bronze)] group-hover:text-[var(--text-chalk)] transition-colors">
                        <span className="hidden md:inline">{t("openYoutube")}</span>
                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.5}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    ) : (
                      <span className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[var(--text-faint)]">
                        {t("archivePending")}
                      </span>
                    )}
                  </div>
                </div>
              );

              if (item.url) {
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="watch"
                    onMouseEnter={() => setHoveredId(item.id)}
                    onFocus={() => setHoveredId(item.id)}
                    className="block focus:outline-none"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  className="block"
                >
                  {content}
                </div>
              );
            })}
          </div>

          {/* Превью-кадр при наведении на десктопе */}
          <div className="hidden lg:block lg:col-span-4 lg:col-start-9 sticky top-28">
            <div className="flex items-center justify-between font-mono-tabular text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] mb-3">
              <span>{t("previewHint")}</span>
              <span className="text-[var(--accent-bronze)]">{activeItem.duration}</span>
            </div>
            <div className="transition-opacity duration-500" data-cursor="watch">
              <EditorialPlaceholder
                key={activeItem.id}
                indexLabel={`MEDIA · ${activeItem.index}`}
                caption={t(`items.${activeItem.id}.frameCaption`)}
                assetHint={activeItem.assetHint}
                aspectClass="aspect-[16/10]"
                tone={activeItem.tone}
                watermark={activeItem.year}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
