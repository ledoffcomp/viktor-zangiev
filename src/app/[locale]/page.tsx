import { setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/sections/HeroSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { MediaHubSection } from "@/components/sections/MediaHubSection";
import { ComicReaderSection } from "@/components/sections/ComicReaderSection";
import { CameoMerchSection } from "@/components/sections/CameoMerchSection";
import { ShaolinSection } from "@/components/sections/ShaolinSection";
import { BookingSection } from "@/components/sections/BookingSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main>
      <HeroSection />
      <TimelineSection />
      <MediaHubSection />
      <ComicReaderSection />
      <CameoMerchSection />
      <ShaolinSection />
      <BookingSection />
    </main>
  );
}
