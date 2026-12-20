import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert, Sparkles } from "lucide-react";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Sacred Remedies – Personalised Spiritual Alignment",
  description:
    "Explore josiyar.in®'s personalised approach to traditional Vedic spiritual remedies: mantra disciplines, spiritual habits, gemstone guidance, and numerological alignment.",
  alternates: { canonical: "/remedies" },
};

const REMEDY_CATEGORIES = [
  {
    number: "01",
    title: "Traditional Mantra Practices",
    description:
      "Mindful devotional recitation practices recommended only after evaluating an individual's personal chart, language comfort, and daily routine.",
  },
  {
    number: "02",
    title: "Spiritual Disciplines",
    description:
      "Simple, grounding observances centred on stillness, charity, gratitude, and ethical focus that integrate gracefully into everyday life.",
  },
  {
    number: "03",
    title: "Traditional Gemstone Guidance",
    description:
      "Thoughtful evaluation of classical Navaratna gemstone associations tailored to the individual horoscope rather than generic sun-sign trends.",
  },
  {
    number: "04",
    title: "Numerological Guidance",
    description:
      "Exploration of name harmony, signature alignment, and auspicious numerical considerations within traditional Vedic numerology.",
  },
  {
    number: "05",
    title: "Personalised Spiritual Practices",
    description:
      "Every person's responsibilities and environment differ; recommendations are adapted thoughtfully for clients in India and abroad.",
  },
  {
    number: "06",
    title: "Traditional Planetary Remedies",
    description:
      "Respectful planetary observances aligned with classical Vedic principles, including the practice's focus on Venus (Sukra) and Rahu.",
  },
];

export default function RemediesPage() {
  return (
    <>
      <PageHero
        eyebrow="Sacred Remedies"
        title="Traditional Wisdom. Personalised Remedies. Spiritual Alignment."
        description="Inspired by the sacred wisdom associated with Siddhar Bogar and traditional Vedic astrology, josiyar.in® offers simple, personalised spiritual practices—never one-size-fits-all prescriptions."
        breadcrumbs={[{ label: "Sacred Remedies" }]}
        image="/images/editorial/sacred-remedies.jpg"
        imageAlt="Natural faceted emerald and yellow sapphire gemstones with rudraksha beads and brass kalasha"
        primaryCta={{ label: "Explore Personal Guidance", href: "/book" }}
      />

      <section className="bg-[#FAF8F1] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-14">
          <div className="max-w-3xl space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#006B4B]">
              Personalised Remedial Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#092F26]">
              Designed for Clarity and Everyday Life
            </h2>
            <p className="text-base text-[#465A53] leading-relaxed">
              josiyar.in® does not believe in treating every seeker identically or
              overwhelming clients with fear-driven rituals. Remedial guidance begins only
              after examining your individual horoscope, questions, and practical
              circumstances—supporting calm spiritual alignment that fits naturally into
              modern personal and professional life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REMEDY_CATEGORIES.map((item) => (
              <article
                key={item.number}
                className="rounded-sm bg-[#FFFFFF] border border-[#D5AD3F]/35 p-7 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl font-semibold text-[#D5AD3F]">
                      {item.number}
                    </span>
                    <Sparkles className="h-4 w-4 text-[#006B4B]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#092F26]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#465A53] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Transparent Ethics & Disclaimer */}
          <div className="rounded-sm bg-[#092F26] text-[#FAF8F1] border border-[#D5AD3F]/45 p-7 sm:p-10 flex flex-col md:flex-row gap-6 items-start">
            <ShieldAlert className="h-8 w-8 text-[#E7CB78] shrink-0" aria-hidden="true" />
            <div className="space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                Ethical Commitments &amp; Important Disclaimers
              </h2>
              <ul className="space-y-2 text-sm text-[#FAF8F1]/80 list-disc pl-5">
                <li>
                  Traditional remedies and gemstone recommendations are spiritual
                  disciplines and are never represented as guaranteed outcomes or medical
                  cures.
                </li>
                <li>
                  josiyar.in® does not manufacture, prescribe, or dispense unverified
                  medicines, rare-herb preparations, or pharmaceutical substitutes.
                </li>
                <li>
                  Remedial suggestions are tailored privately during individual
                  consultations rather than published as generic formulas online.
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  href="/disclaimer"
                  className="text-xs font-semibold uppercase tracking-[0.15em] text-[#E7CB78] underline underline-offset-4 hover:text-white"
                >
                  Read Full Astrology Disclaimer
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
