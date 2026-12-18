import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Manrope,
  Noto_Sans_JP,
  Shippori_Mincho,
} from "next/font/google";
import { routing } from "@/i18n/routing";
import { GrainOverlay } from "@/components/layout/GrainOverlay";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { LenisProvider } from "@/components/motion/LenisProvider";
import { CustomCursor } from "@/components/motion/CustomCursor";
import "@/styles/editorial.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const shipporiMincho = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-shippori",
  display: "swap",
  preload: false,
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-noto-jp",
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const t = await getTranslations({ locale: resolvedLocale, namespace: "meta" });

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://viktorzangiev.com";

  return {
    metadataBase: new URL(baseUrl),
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: resolvedLocale === "ru" ? "/" : `/${resolvedLocale}`,
      languages: {
        ru: "/",
        en: "/en",
        ja: "/ja",
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      title: t("title"),
      description: t("description"),
      locale: resolvedLocale === "ru" ? "ru_RU" : resolvedLocale === "ja" ? "ja_JP" : "en_US",
      images: [
        {
          url: "/og-cover.jpg",
          width: 1200,
          height: 630,
          alt: t("title"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  const fontClasses = [
    cormorant.variable,
    manrope.variable,
    jetbrainsMono.variable,
    shipporiMincho.variable,
    notoSansJp.variable,
  ].join(" ");

  return (
    <html lang={locale} className={fontClasses}>
      <body className="antialiased selection:bg-[var(--accent-terracotta)] selection:text-[var(--text-chalk)]">
        <NextIntlClientProvider messages={messages}>
          <LenisProvider>
            <Preloader />
            <GrainOverlay />
            <CustomCursor />
            <Header />
            {children}
            <Footer />
          </LenisProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
