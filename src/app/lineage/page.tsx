import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Sacred Lineage – Siddhar Bogar, Sukrachariyar & Planetary Heritage",
  description:
    "Explore the spiritual heritage of josiyar.in®: the Tamil Siddhar tradition, Siddhar Bogar, Palani Murugan Navapashana lore, Sukrachariyar, Sanjeevi Mantra traditions, and Venus & Rahu philosophy.",
  alternates: { canonical: "/lineage" },
};

const LINEAGE_CHAPTERS = [
  {
    number: "01",
    title: "The Siddhar Tradition",
    subtitle: "Contemplative Wisdom of Classical Tamil Heritage",
    body: [
      "Across South Indian spiritual culture, the Siddhars are revered as contemplative sages who devoted their lives to inner stillness, ethical discipline, meditation, and deep observation of nature and human consciousness.",
      "Their poetic and philosophical legacy emphasises self-knowledge, compassion, and harmonious living—values that continue to inspire respectful spiritual inquiry today.",
    ],
  },
  {
    number: "02",
    title: "Siddhar Bogar",
    subtitle: "A Revered Pillar of Devotional & Siddha Lore",
    body: [
      "Among the classical Siddhar lineage, Siddhar Bogar holds a uniquely honoured place in Tamil spiritual tradition. Revered as a master of spiritual discipline and traditional knowledge, Bogar is celebrated across generations of devotees and seekers.",
      "Within josiyar.in®, Siddhar Bogar's spiritual legacy serves as an enduring beacon of humility, service, and disciplined inquiry.",
    ],
  },
  {
    number: "03",
    title: "Palani Murugan & Navapashana Heritage",
    subtitle: "Sacred Devotional Tradition",
    body: [
      "According to sacred tradition associated with the hill temple of Palani in Tamil Nadu, Siddhar Bogar is linked with the creation of the revered Palani Murugan Navapashana idol and traditional knowledge of rare herbs and spiritual practices.",
      "In presenting this cherished heritage, josiyar.in® honours devotional history respectfully while clearly distinguishing sacred belief and lineage narrative from independently verified historical or scientific study.",
    ],
  },
  {
    number: "04",
    title: "Guru Lineage",
    subtitle: "Continuity of Spiritual Foundation",
    body: [
      "Traditional Indian knowledge systems place deep value on Guru-parampara—the transmission of contemplative understanding, ethical restraint, and interpretive insight across teachers and disciples.",
      "josiyar.in® identifies its spiritual foundation with the Guru lineage of Siddhar Bogar, grounding every modern consultation in continuity rather than fleeting trends.",
    ],
  },
  {
    number: "05",
    title: "Sukrachariyar",
    subtitle: "Preceptor Wisdom & Discernment",
    body: [
      "In classical Puranic and Jyotisha symbolism, Sukrachariyar (associated with Sukra / Venus) is regarded as a preceptor of subtle knowledge, renewal, diplomacy, and deep discernment.",
      "Within the lineage ethos of josiyar.in®, reverence for Sukrachariyar informs a consultation style rooted in foresight, poise, and constructive guidance.",
    ],
  },
  {
    number: "06",
    title: "Sanjeevi Mantra Traditions",
    subtitle: "Spiritual Renewal & Steadiness",
    body: [
      "Traditionally associated in classical lore with Sukrachariyar, the Sanjeevi tradition symbolises spiritual resilience, protection of inner vitality, and restoration of purpose during challenging seasons.",
      "Rather than presenting unverified ritual claims or mechanical promises, josiyar.in® respects these traditions as contemplative disciplines of devotion, steadiness, and faith.",
    ],
  },
  {
    number: "07",
    title: "Venus & Rahu Philosophy",
    subtitle: "Understanding the Kaliyuga Horizon",
    body: [
      "Within josiyar.in®'s stated spiritual philosophy, Venus (Sukra) is regarded as the Guru of Kaliyuga and Rahu as the King of Kaliyuga. Together, they symbolise the delicate balance between refined wisdom and worldly ambition.",
      "This lens helps consultations examine relational harmony, creative expression, cross-border opportunity, and the inner discipline needed in an era of rapid change.",
    ],
  },
  {
    number: "08",
    title: "Traditional Spiritual Remedies",
    subtitle: "Accessible, Personalised & Grounded",
    body: [
      "Flowing from this heritage, josiyar.in® approaches spiritual remedies as personalised, calm disciplines—spanning prayerful mantra observances, daily spiritual alignment, and considered traditional guidance—never as guaranteed outcomes or medical substitutes.",
    ],
  },
];

export default function LineagePage() {
  return (
    <>
      <PageHero
        eyebrow="Sacred Heritage & Tradition"
        title="Rooted in the Wisdom of Siddhar Bogar"
        description="Exploring the spiritual heritage, Guru lineage, Sukrachariyar and Sanjeevi Mantra traditions, and Kaliyuga planetary philosophy guiding josiyar.in®."
        breadcrumbs={[{ label: "Our Lineage" }]}
        image="/images/editorial/siddhar-lineage.jpg"
        imageAlt="Carved South Indian granite temple mandapam colonnade at golden dawn"
        primaryCta={{ label: "Explore Sacred Remedies", href: "/remedies" }}
      />

      {/* Distinction Banner */}
      <section className="bg-[#FFFFFF] border-b border-[#092F26]/10 py-6">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="text-xs sm:text-sm text-[#465A53] leading-relaxed border-l-2 border-[#D5AD3F] pl-4">
            <strong className="text-[#092F26]">Editorial Transparency:</strong> The
            narratives presented below express traditional Tamil Siddhar heritage,
            devotional lore, and the stated spiritual lineage of josiyar.in®, which are
            distinct from independently verified historical documentation or empirical
            scientific claims.
          </p>
        </div>
      </section>

      {/* 8 Lineage Chapters */}
      <section className="bg-[#FAF8F1] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {LINEAGE_CHAPTERS.map((chapter) => (
              <article
                key={chapter.number}
                className="rounded-sm bg-[#FFFFFF] border border-[#D5AD3F]/35 p-7 sm:p-8 shadow-[0_10px_30px_rgba(9,47,38,0.05)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#092F26]/10 pb-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#006B4B]">
                      {chapter.subtitle}
                    </span>
                    <span className="font-serif text-2xl font-semibold text-[#D5AD3F]">
                      {chapter.number}
                    </span>
                  </div>
                  <h2 className="mt-5 font-serif text-2xl sm:text-3xl font-semibold text-[#092F26]">
                    {chapter.title}
                  </h2>
                  <div className="mt-4 space-y-3 text-sm sm:text-base text-[#465A53] leading-relaxed">
                    {chapter.body.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Visual Feature Strip */}
          <div className="mt-12 rounded-sm bg-[#092F26] text-[#FAF8F1] border border-[#D5AD3F]/45 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px]">
              <Image
                src="/images/editorial/planetary-philosophy.jpg"
                alt="Sculpted golden planetary orbits cradling pearl-gold and obsidian-emerald spheres"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E7CB78]">
                Continuum of Guidance
              </p>
              <h2 className="font-serif text-3xl font-semibold text-white">
                From Ancient Heritage to Modern Personal Clarity
              </h2>
              <p className="text-sm sm:text-base text-[#FAF8F1]/80 leading-relaxed">
                Whether navigating marriage compatibility, business leadership, or
                personal introspection, josiyar.in® translates this enduring spiritual
                philosophy into calm, respectful consultation.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center rounded-sm bg-[#D5AD3F] hover:bg-[#E7CB78] text-[#092F26] px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] transition-colors"
                >
                  Book a Consultation
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#D5AD3F]/60 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF8F1] hover:bg-[#FAF8F1]/10 transition-colors"
                >
                  <span>Explore All 10 Services</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
