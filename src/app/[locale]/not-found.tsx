import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <main className="min-h-[85svh] flex items-center bg-[var(--bg-primary)] pt-24">
      <div className="editorial-container">
        <p className="eyebrow mb-5">{t("eyebrow")}</p>
        <h1 className="font-display text-5xl md:text-7xl text-[var(--text-chalk)] leading-[1.06] max-w-2xl mb-10">
          {t("title")}
        </h1>
        <Link href="/" className="editorial-btn">
          <span>{t("cta")}</span>
        </Link>
      </div>
    </main>
  );
}
