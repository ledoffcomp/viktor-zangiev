import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { EditorialPlaceholder } from "@/components/ui/EditorialPlaceholder";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const t = await getTranslations({ locale: resolvedLocale, namespace: "pressKit" });

  return {
    title: `${t("title")} — ${t("eyebrow")}`,
    description: t("subtitle"),
  };
}

interface Fact {
  k: string;
  v: string;
}

export default async function PressKitPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pressKit");

  const facts = t.raw("facts") as Fact[];
  const achievements = t.raw("achievements") as string[];

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] pt-28 pb-20">
      <div className="editorial-container print-only-sheet max-w-5xl">
        {/* Верхняя навигация пресс-кита */}
        <div className="no-print flex items-center justify-between gap-4 pb-8 mb-10 hairline-b">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] hover:text-[var(--text-chalk)] transition-colors"
          >
            <ArrowLeft size={15} strokeWidth={1.5} />
            <span>{t("backBtn")}</span>
          </Link>
        </div>

        {/* Заголовок пресс-кита */}
        <header className="editorial-grid items-start pb-10 mb-10 hairline-b">
          <div className="col-span-12 md:col-span-8">
            <p className="eyebrow print-accent mb-4">{t("eyebrow")}</p>
            <h1 className="font-display font-light text-[clamp(2.8rem,6vw,5.2rem)] leading-[1.0] text-[var(--text-chalk)]">
              {t("title")}
            </h1>
            <p className="mt-5 text-[15px] md:text-[17px] leading-relaxed text-[var(--text-muted)] max-w-2xl">
              {t("subtitle")}
            </p>
          </div>

          <div className="col-span-12 md:col-span-4 mt-8 md:mt-0">
            <EditorialPlaceholder
              indexLabel="PRESS · 01"
              caption={t("frameCaption")}
              src="/media/press-kit-headshot.jpg"
              objectPosition="center 18%"
              aspectClass="aspect-[3/4]"
              tone="bronze"
            />
          </div>
        </header>

        {/* Анкета и титулы */}
        <section className="editorial-grid gap-y-10 pb-10 mb-10 hairline-b">
          <div className="col-span-12 md:col-span-5">
            <h2 className="eyebrow print-accent mb-5">{t("quickFactsTitle")}</h2>
            <dl className="divide-y divide-[var(--line-hairline)] border-y border-[var(--line-hairline)]">
              {facts.map((fact) => (
                <div key={fact.k} className="py-3">
                  <dt className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {fact.k}
                  </dt>
                  <dd className="mt-1 text-sm text-[var(--text-chalk)]/92">
                    {fact.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="col-span-12 md:col-span-7 md:pl-6">
            <h2 className="eyebrow print-accent mb-5">{t("achievementsTitle")}</h2>
            <ul className="space-y-3 text-sm leading-relaxed text-[var(--text-chalk)]/88">
              {achievements.map((item) => (
                <li key={item} className="flex items-baseline gap-3">
                  <span className="h-1.5 w-1.5 bg-[var(--accent-bronze)] shrink-0 translate-y-[-1px]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Юридическая заметка и контакты */}
        <section className="editorial-grid gap-y-8">
          <div className="col-span-12 md:col-span-6">
            <h2 className="eyebrow print-accent mb-3">{t("legalTitle")}</h2>
            <p className="text-xs md:text-[13px] leading-relaxed text-[var(--text-muted)]">
              {t("legalText")}
            </p>
          </div>
          <div className="col-span-12 md:col-span-6 md:pl-6">
            <h2 className="eyebrow print-accent mb-3">{t("contactTitle")}</h2>
            <p className="text-xs md:text-[13px] leading-relaxed text-[var(--text-muted)]">
              {t("contactText")}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
