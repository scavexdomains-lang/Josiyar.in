import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Globe2, HeartHandshake, Shield } from "lucide-react";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";
import { PageHero } from "@/components/PageHero";
import { ASTROLOGY_SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About the Guru – Philosophy & Heritage",
  description:
    "Discover josiyar.in® – The Guru of Kaliyuga: our VIP and international Vedic astrology practice, Siddhar Bogar lineage inspiration, Venus and Rahu philosophy, and compassionate guidance.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the Guru & Practice"
        title="josiyar.in® – The Guru of Kaliyuga"
        description="India's VIP & International Vedic Scientific Astrologer—uniting traditional Vedic astrological knowledge, Siddhar spiritual heritage, and compassionate personal consultation."
        breadcrumbs={[{ label: "About the Guru" }]}
        image="/images/editorial/consultation-study.jpg"
        imageAlt="Private consultation study with dark rosewood desk, brass astrolabe, and emerald velvet armchair"
        primaryCta={{ label: "Book a Private Consultation", href: "/book" }}
      />

      {/* Editorial Narrative */}
      <section className="bg-[#FAF8F1] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-16">
          {/* 1 & 2: Introduction & Identity */}
          <article className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#006B4B]">
                01 / Brand Identity
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#092F26]">
                A Distinguished Vedic Astrology Consultancy
              </h2>
            </div>
            <div className="md:col-span-8 space-y-4 text-base text-[#465A53] leading-relaxed">
              <p>
                josiyar.in® – The Guru of Kaliyuga is dedicated to offering thoughtful
                spiritual insight, classical astrological interpretation, and practical
                traditional guidance for life&apos;s consequential decisions.
              </p>
              <p>
                Positioned as India&apos;s VIP &amp; International Vedic Scientific
                Astrologer, the brand bridges revered Indian spiritual wisdom with a calm,
                modern consultancy standard—serving individuals, families, executives, and
                global seekers with dignity and discretion.
              </p>
              <p className="text-xs text-[#465A53]/90 italic">
                Note: The designation &ldquo;VIP &amp; International Vedic Scientific
                Astrologer&rdquo; expresses the brand&apos;s stated consultancy
                positioning and structured interpretive approach; it does not imply
                external academic or scientific certification.
              </p>
            </div>
          </article>

          <div className="gold-rule" />

          {/* 3 & 4: Philosophy & VIP / International Positioning */}
          <article className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#006B4B]">
                02 / Philosophy &amp; Reach
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#092F26]">
                Wisdom Beyond Geographical Boundaries
              </h2>
            </div>
            <div className="md:col-span-8 space-y-4 text-base text-[#465A53] leading-relaxed">
              <p>
                Life&apos;s crossroads rarely respect borders. josiyar.in® serves a broad
                spectrum of clients—including political leaders, cinema personalities,
                cricketers and sports professionals, business leaders, international
                clients, and families—each approaching consultation with distinct
                responsibilities and personal questions.
              </p>
              <p>
                Rather than presenting fatalistic predictions or sensational claims, the
                practice emphasises clarity, timing awareness, ethical discernment, and
                personal steadiness. Every enquiry is treated with quiet confidentiality.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                {[
                  {
                    icon: Compass,
                    label: "Personalised Clarity",
                    text: "Individual horoscopes & life context",
                  },
                  {
                    icon: Globe2,
                    label: "Global Access",
                    text: "Online & WhatsApp coordination",
                  },
                  {
                    icon: Shield,
                    label: "Strict Discretion",
                    text: "Private VIP & family consultations",
                  },
                ].map((box) => {
                  const Icon = box.icon;
                  return (
                    <div
                      key={box.label}
                      className="rounded-sm bg-white border border-[#D5AD3F]/35 p-4"
                    >
                      <Icon className="h-5 w-5 text-[#006B4B]" aria-hidden="true" />
                      <h3 className="mt-2.5 font-serif text-lg font-semibold text-[#092F26]">
                        {box.label}
                      </h3>
                      <p className="mt-1 text-xs text-[#465A53]">{box.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </article>

          <div className="gold-rule" />

          {/* 5 & 6: Siddhar Bogar Lineage & Sukrachariyar / Sanjeevi Mantra */}
          <article className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[#D5AD3F]/45 shadow-md">
                <Image
                  src="/images/editorial/siddhar-lineage.jpg"
                  alt="South Indian carved stone temple mandapam overlooking misty forested hills"
                  fill
                  sizes="(max-width: 768px) 100vw, 38vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-7 space-y-4 text-base text-[#465A53] leading-relaxed">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#006B4B]">
                03 / Sacred Spiritual Foundation
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#092F26]">
                Siddhar Bogar, Sukrachariyar &amp; Sanjeevi Mantra Traditions
              </h2>
              <p>
                The spiritual ethos of {SITE_CONFIG.brandName} draws deeply from the
                revered Siddhar heritage associated with Siddhar Bogar and the sacred
                traditions of Palani Murugan. Within this traditional lineage, Siddhar
                Bogar is remembered in connection with the Navapashana idol of Palani
                Murugan, rare botanical wisdom, and enduring spiritual discipline.
              </p>
              <p>
                The practice identifies itself with the Guru lineage of Siddhar Bogar and
                the spiritual traditions linked with Sukrachariyar and the Sanjeevi
                Mantra—honouring devotional heritage while thoughtfully distinguishing
                spiritual lineage narratives from independently established historical
                records.
              </p>
              <Link
                href="/lineage"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#006B4B] hover:text-[#092F26] pt-2"
              >
                <span>Read the Full Sacred Lineage</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <div className="gold-rule" />

          {/* 7 & 8: Planetary Philosophy & Remedies */}
          <article className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#006B4B]">
                04 / Planetary Philosophy &amp; Remedies
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#092F26]">
                Venus, Rahu &amp; Personalised Alignment
              </h2>
            </div>
            <div className="md:col-span-8 space-y-4 text-base text-[#465A53] leading-relaxed">
              <p>
                In the philosophy articulated by josiyar.in®, Venus (Sukra) is revered in
                association with the Guru of Kaliyuga, while Rahu is regarded as the King
                of Kaliyuga. Studying how these planetary archetypes interact with an
                individual&apos;s chart guides both interpretation and remedial counsel.
              </p>
              <p>
                Remedies are never offered as mechanical, one-size-fits-all formulas.
                Instead, recommendations—whether gentle mantra disciplines, spiritual
                habits, numerological considerations, or traditional gemstone guidance—are
                shaped around the individual&apos;s chart and practical daily life.
              </p>
            </div>
          </article>

          <div className="gold-rule" />

          {/* 9 & 10: Areas of Expertise & Compassionate Commitment */}
          <article className="rounded-sm bg-[#092F26] text-[#FAF8F1] p-7 sm:p-10 border border-[#D5AD3F]/40 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E7CB78]">
                  05 / Commitment &amp; Expertise
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-white">
                  Compassionate Guidance Across Ten Disciplines
                </h2>
              </div>
              <HeartHandshake className="h-9 w-9 text-[#D5AD3F] shrink-0" aria-hidden="true" />
            </div>

            <p className="text-sm sm:text-base text-[#FAF8F1]/80 leading-relaxed">
              Above all, consultation at josiyar.in® is anchored in empathy, clarity, and
              honest responsibility. We listen attentively, communicate without fear-mongering,
              and respect the boundaries between spiritual counsel and medical, legal, or
              financial professions.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2">
              {ASTROLOGY_SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="rounded-sm bg-[#06211B] border border-[#D5AD3F]/30 hover:border-[#E7CB78] px-3 py-2.5 text-xs font-medium text-[#FAF8F1] hover:text-[#E7CB78] transition-colors text-center"
                >
                  {s.shortTitle}
                </Link>
              ))}
            </div>
          </article>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
