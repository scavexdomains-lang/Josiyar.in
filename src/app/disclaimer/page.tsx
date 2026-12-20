import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Astrology Disclaimer",
  description:
    "Important disclaimer regarding traditional Vedic astrology, spiritual remedies, gemstones, health guidance, and non-guaranteed outcomes at josiyar.in®.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <>
      <PageHero
        eyebrow="Transparency & Boundaries"
        title="Astrology Disclaimer"
        description="Clear, honest boundaries regarding traditional Vedic astrology, spiritual remedies, gemstones, and professional advice."
        breadcrumbs={[{ label: "Disclaimer" }]}
      />

      <section className="bg-[#FAF8F1] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-sm bg-white border border-[#D5AD3F]/35 p-7 sm:p-10 space-y-6 text-sm sm:text-base text-[#465A53] leading-relaxed">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                1. Traditional Spiritual &amp; Interpretive Practice
              </h2>
              <p className="mt-2">
                Astrology, numerology, Prasanna, Face Reading Prasannam, and spiritual
                remedies offered by {SITE_CONFIG.brandName} are traditional spiritual and
                interpretive practices rooted in cultural and philosophical heritage. The
                phrase &ldquo;VIP &amp; International Vedic Scientific Astrologer&rdquo;
                reflects the brand&apos;s supplied positioning and structured approach,
                without implying external scientific certification or empirical medical
                validation.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                2. No Guaranteed Predictions or Outcomes
              </h2>
              <p className="mt-2">
                Astrological interpretations and remedies are not guaranteed predictions,
                certainties, or promises of specific life, marriage, career, business, or
                financial outcomes.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                3. Not Medical, Psychological, Legal, or Financial Advice
              </h2>
              <p className="mt-2">
                Consultations never replace qualified medical care, licensed mental health
                therapy or psychiatry, legal counsel, or regulated financial and
                investment advice. Health-related concerns should always be discussed with
                qualified physicians and healthcare professionals.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                4. Gemstones &amp; Traditional Remedies
              </h2>
              <p className="mt-2">
                Gemstones and traditional spiritual remedies are recommended strictly as
                personal spiritual observances and must not be represented or relied upon
                as guaranteed cures, medical treatments, or commercial guarantees.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                5. Spiritual Lineage &amp; Historical Distinction
              </h2>
              <p className="mt-2">
                References to Siddhar Bogar, Palani Murugan Navapashana heritage,
                Sukrachariyar, the Sanjeevi Mantra, and the roles of Venus and Rahu
                represent traditional devotional beliefs and the stated spiritual
                philosophy of the practice, distinct from independently established
                historical or scientific claims.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
