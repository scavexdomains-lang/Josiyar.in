import type { Metadata } from "next";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";
import { KnowledgeArchiveClient } from "@/components/KnowledgeArchiveClient";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Knowledge Centre – Essays on Vedic Astrology & Siddhar Heritage",
  description:
    "Explore reviewed essays from josiyar.in® across Vedic Astrology, Vedic Numerology, Planetary Interpretations, Venus and Rahu, Marriage Compatibility, Gemology, Prasanna, and Siddhar Bogar heritage.",
  alternates: { canonical: "/knowledge-centre" },
};

export default function KnowledgeCentrePage() {
  return (
    <>
      <PageHero
        eyebrow="Knowledge Centre"
        title="Explore the Wisdom of Vedic Astrology"
        description="Original, thoughtfully reviewed introductory essays exploring traditional Vedic astrology, numerology, Prasanna, gemology, Venus and Rahu philosophy, and Siddhar Bogar heritage."
        breadcrumbs={[{ label: "Knowledge Centre" }]}
      />

      <section className="bg-[#FAF8F1] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <KnowledgeArchiveClient />
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
