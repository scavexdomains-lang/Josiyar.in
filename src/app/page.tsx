import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  Compass,
  Globe2,
  HeartHandshake,
  Landmark,
  Layers,
  Shield,
  Sparkles,
  Trophy,
  Users,
  Clapperboard,
} from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";
import { KnowledgeHomePreview } from "@/components/KnowledgeHomePreview";
import { RevealSection, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { HOME_FAQS } from "@/data/faq";
import { ASTROLOGY_SERVICES, LIFE_CHAPTERS } from "@/data/services";
import { DISCIPLINE_STRIP, SITE_CONFIG, buildWhatsAppUrl } from "@/lib/constants";

const VIP_AUDIENCES = [
  {
    title: "Political Leaders",
    subtitle: "Public Service & Governance Transitions",
    icon: Landmark,
  },
  {
    title: "Cinema Personalities",
    subtitle: "Creative Journeys & Public Presence",
    icon: Clapperboard,
  },
  {
    title: "Sports Professionals",
    subtitle: "Focus, Discipline & Career Milestones",
    icon: Trophy,
  },
  {
    title: "Business Leaders",
    subtitle: "Executive Strategy & Enterprise Timing",
    icon: Briefcase,
  },
  {
    title: "International Clients",
    subtitle: "Global Remote & Time-Zone Coordination",
    icon: Globe2,
  },
  {
    title: "Individuals and Families",
    subtitle: "Personal Clarity, Marriage & Harmony",
    icon: Users,
  },
];

const LINEAGE_SEQUENCE = [
  { step: "01", label: "Siddhar Heritage" },
  { step: "02", label: "Guru Lineage" },
  { step: "03", label: "Traditional Knowledge" },
  { step: "04", label: "Spiritual Guidance" },
  { step: "05", label: "Personal Transformation" },
];

const REMEDY_PILLARS = [
  {
    title: "Traditional Mantra Practices",
    detail:
      "Time-honoured meditative recitation disciplines recommended according to individual horoscope suitability and spiritual readiness.",
  },
  {
    title: "Spiritual Disciplines",
    detail:
      "Practical daily habits of reflection, gratitude, and mindful observance designed to integrate naturally into modern routines.",
  },
  {
    title: "Traditional Gemstone Guidance",
    detail:
      "Personalised assessment of gemstone associations rooted in individual chart analysis rather than generic prescription.",
  },
  {
    title: "Numerological Guidance",
    detail:
      "Thoughtful alignment around names and numerical symbolism explored within classical Vedic numerological principles.",
  },
  {
    title: "Personalised Spiritual Practices",
    detail:
      "Tailored recommendations shaped around each seeker's unique duties, lifestyle, and geographical circumstances.",
  },
  {
    title: "Traditional Planetary Remedies",
    detail:
      "Spiritual observances guided by classical planetary philosophy, including the practice's focus on Venus (Sukra) and Rahu.",
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    number: "01",
    title: "Traditional Vedic Foundation",
    description: "Guidance inspired by classical Indian astrological traditions.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Multiple Areas of Expertise",
    description:
      "Consultation across numerology, Prasanna, gemology and important life matters.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Personalised Approach",
    description:
      "Guidance based on individual concerns and consultation requirements.",
    icon: Sparkles,
  },
  {
    number: "04",
    title: "Spiritual Heritage",
    description:
      "A practice inspired by the lineage and wisdom associated with Siddhar Bogar.",
    icon: Award,
  },
  {
    number: "05",
    title: "International Accessibility",
    description:
      "A consultation-oriented service designed to reach individuals beyond geographical boundaries.",
    icon: Globe2,
  },
  {
    number: "06",
    title: "Compassionate Guidance",
    description:
      "A focus on clarity, understanding and practical spiritual guidance.",
    icon: HeartHandshake,
  },
];

const CONSULTATION_STEPS = [
  {
    step: "Step 01",
    title: "Choose Your Service",
    description: "Select the area where you require astrological guidance.",
  },
  {
    step: "Step 02",
    title: "Share Your Details",
    description:
      "Provide your name, contact details, preferred consultation method and relevant birth information.",
  },
  {
    step: "Step 03",
    title: "Schedule Your Appointment",
    description: "Choose a suitable date and preferred time for consultation.",
  },
  {
    step: "Step 04",
    title: "Receive Personal Guidance",
    description: "Receive confirmation and consultation instructions through WhatsApp.",
  },
];

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* =====================================================================
          SECTION 01 – PREMIUM HERO SECTION
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#092F26] text-[#FAF8F1]">
        {/* Subtle Architectural & Celestial Background Geometry */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(7,158,105,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(213,173,63,0.12),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 -left-36 h-[480px] w-[480px] rounded-full border border-[#D5AD3F]/10"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D5AD3F]/45 bg-[#06211B]/70 px-4 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D5AD3F]" aria-hidden="true" />
                <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E7CB78]">
                  VIP &amp; International Vedic Astrology
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.09] tracking-tight text-white">
                Discover Clarity.{" "}
                <span className="text-[#E7CB78] italic font-medium">
                  Understand Your Destiny.
                </span>{" "}
                Transform Your Journey.
              </h1>

              <p className="text-base sm:text-lg text-[#FAF8F1]/82 leading-relaxed max-w-2xl">
                josiyar.in® – The Guru of Kaliyuga is a Vedic astrology consultancy
                dedicated to providing spiritual insights, traditional astrological
                guidance and practical remedies for life&apos;s important decisions. With a
                compassionate approach and a foundation in traditional knowledge, the
                practice helps individuals seek clarity in relationships, marriage, career,
                business, wealth, property and personal well-being.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center rounded-sm bg-[#D5AD3F] hover:bg-[#E7CB78] text-[#092F26] px-7 py-4 min-h-[50px] text-xs font-bold uppercase tracking-[0.16em] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-all"
                >
                  Book a Private Consultation
                </Link>
                <Link
                  href="/lineage"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#D5AD3F]/60 bg-transparent hover:bg-[#FAF8F1]/10 text-[#FAF8F1] px-7 py-4 min-h-[50px] text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
                >
                  <span>Discover Our Lineage</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#E7CB78]" aria-hidden="true" />
                </Link>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#FAF8F1]/70">
                <span className="inline-flex items-center gap-2">
                  <Shield className="h-3.5 w-3.5 text-[#D5AD3F]" aria-hidden="true" />
                  <span>Confidential Consultations</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Globe2 className="h-3.5 w-3.5 text-[#D5AD3F]" aria-hidden="true" />
                  <span>India &amp; Worldwide Remote Coordination</span>
                </span>
              </div>
            </div>

            {/* Right Visual Composition (Celestial Orbits + Editorial Imagery, No Invented Portraits) */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Orbiting Decorative Rings */}
                <div
                  aria-hidden="true"
                  className="animate-orbit-slow pointer-events-none absolute -inset-4 sm:-inset-6 rounded-full border border-dashed border-[#D5AD3F]/30"
                >
                  <span className="absolute top-3 left-1/4 h-2.5 w-2.5 rounded-full bg-[#E7CB78]" />
                </div>
                <div
                  aria-hidden="true"
                  className="animate-orbit-reverse pointer-events-none absolute -inset-1 sm:-inset-2 rounded-full border border-[#079E69]/35"
                >
                  <span className="absolute bottom-4 right-1/4 h-2 w-2 rounded-full bg-[#079E69]" />
                </div>

                {/* Editorial Framed Hero Visual */}
                <div className="relative aspect-[4/3] sm:aspect-[5/4] overflow-hidden rounded-sm border border-[#D5AD3F]/50 bg-[#06211B] shadow-[0_32px_80px_rgba(0,0,0,0.55)]">
                  <Image
                    src="/images/editorial/hero-armillary.jpg"
                    alt="Antique brass celestial armillary sphere and traditional Vedic astronomical star charts on deep emerald velvet"
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#092F26]/80 via-[#092F26]/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E7CB78]">
                        {SITE_CONFIG.descriptor}
                      </p>
                      <p className="font-serif text-lg text-white mt-0.5">
                        {SITE_CONFIG.positioning}
                      </p>
                    </div>
                    <Image
                      src={SITE_CONFIG.emblemPath}
                      alt=""
                      width={64}
                      height={64}
                      className="h-11 w-11 shrink-0 object-contain opacity-95"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Discipline Strip */}
        <div className="border-t border-[#D5AD3F]/30 bg-[#06211B]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4">
            <ul className="flex flex-wrap items-center justify-center lg:justify-between gap-x-6 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E7CB78]">
              {DISCIPLINE_STRIP.map((item, idx) => (
                <li key={item} className="flex items-center gap-6">
                  <span>{item}</span>
                  {idx < DISCIPLINE_STRIP.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:inline-block h-1 w-1 rounded-full bg-[#D5AD3F]/50"
                    />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 – INTRODUCTION TO JOSIYAR.IN®
      ===================================================================== */}
      <section className="bg-[#FAF8F1] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <RevealSection className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[#D5AD3F]/40 shadow-[0_20px_50px_rgba(9,47,38,0.1)]">
                <Image
                  src="/images/editorial/vedic-manuscripts.jpg"
                  alt="Traditional South Indian palm-leaf manuscripts bound in gold thread beside a traditional brass lamp"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </RevealSection>

            <RevealSection className="lg:col-span-7 space-y-6" delay={0.1}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#006B4B]">
                Introduction to {SITE_CONFIG.brandName}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#092F26] leading-[1.15]">
                Ancient Wisdom. Personal Guidance. A More Meaningful Direction.
              </h2>
              <div className="space-y-4 text-base text-[#465A53] leading-relaxed">
                <p>
                  josiyar.in® – The Guru of Kaliyuga is a compassionate Vedic astrology
                  practice committed to helping individuals understand life&apos;s
                  challenges through traditional astrological knowledge and spiritual
                  guidance.
                </p>
                <p>
                  The practice focuses on bringing clarity to important life decisions
                  through horoscope interpretation, numerology, Prasanna astrology,
                  gemology and personalised consultations.
                </p>
                <p>
                  Its approach combines traditional spiritual principles with practical,
                  accessible guidance, helping individuals explore possible paths forward
                  in marriage, career, business, relationships, wealth, property and
                  personal well-being.
                </p>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-6 border-t border-[#092F26]/10">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#006B4B] hover:text-[#092F26] pt-4 transition-colors"
                >
                  <span>About the Practice &amp; Philosophy</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#092F26] hover:text-[#006B4B] pt-4 transition-colors"
                >
                  <span>Request Consultation</span>
                  <ArrowRight className="h-4 w-4 text-[#D5AD3F]" aria-hidden="true" />
                </Link>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 – AREAS OF LIFE WE GUIDE (6 Distinct Visual Blocks)
      ===================================================================== */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24 border-t border-b border-[#092F26]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <RevealSection className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#006B4B]">
              Areas of Life We Guide
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#092F26] leading-tight">
              Guidance for Every Important Chapter of Life
            </h2>
          </RevealSection>

          {/* Varied Editorial Composition — 6 visually distinct blocks */}
          <StaggerGrid className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6">
            {LIFE_CHAPTERS.map((chapter, idx) => {
              // Vary column span and visual treatment so blocks are distinct rather than identical
              const spanClass =
                idx === 0
                  ? "md:col-span-7"
                  : idx === 1
                  ? "md:col-span-5"
                  : idx === 2
                  ? "md:col-span-5"
                  : idx === 3
                  ? "md:col-span-7"
                  : "md:col-span-6";

              const isForest = chapter.accentTone === "forest";
              const isEmerald = chapter.accentTone === "emerald";
              const isGold = chapter.accentTone === "gold";

              const cardSurface = isForest
                ? "bg-[#092F26] text-[#FAF8F1] border-[#D5AD3F]/40"
                : isEmerald
                ? "bg-[#006B4B] text-[#FFFFFF] border-[#D5AD3F]/50"
                : isGold
                ? "bg-[#FAF8F1] text-[#092F26] border-[#D5AD3F]/60"
                : "bg-[#F4F5F1] text-[#092F26] border-[#092F26]/15";

              const mutedText =
                isForest || isEmerald ? "text-[#FAF8F1]/80" : "text-[#465A53]";

              return (
                <StaggerItem key={chapter.id} className={spanClass}>
                  <article
                    className={`group h-full rounded-sm border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-[0_20px_48px_rgba(9,47,38,0.12)] ${cardSurface}`}
                  >
                    <div
                      className={`grid ${
                        idx === 0 || idx === 3
                          ? "grid-cols-1 sm:grid-cols-12"
                          : "grid-cols-1"
                      } h-full`}
                    >
                      <div
                        className={`relative overflow-hidden ${
                          idx === 0 || idx === 3
                            ? "sm:col-span-5 aspect-[4/3] sm:aspect-auto min-h-[220px]"
                            : "aspect-[16/10]"
                        }`}
                      >
                        <Image
                          src={chapter.image}
                          alt={chapter.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 45vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 left-3 rounded-sm bg-[#092F26]/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#E7CB78] border border-[#D5AD3F]/40">
                          {chapter.number}
                        </span>
                      </div>

                      <div
                        className={`${
                          idx === 0 || idx === 3 ? "sm:col-span-7" : ""
                        } p-6 sm:p-7 flex flex-col justify-between gap-6`}
                      >
                        <div>
                          <h3 className="font-serif text-2xl sm:text-[1.7rem] font-semibold leading-snug">
                            {chapter.title}
                          </h3>
                          <p className={`mt-3 text-sm leading-relaxed ${mutedText}`}>
                            {chapter.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-current/15">
                          <Link
                            href={`/services/${chapter.serviceSlug}`}
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                              isForest || isEmerald
                                ? "text-[#E7CB78] hover:text-white"
                                : "text-[#006B4B] hover:text-[#092F26]"
                            }`}
                          >
                            <span>Explore More</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                          <Link
                            href={`/book?service=${encodeURIComponent(
                              ASTROLOGY_SERVICES.find((s) => s.slug === chapter.serviceSlug)
                                ?.categoryLabel || ""
                            )}`}
                            className={`inline-flex items-center justify-center rounded-sm px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                              isForest || isEmerald
                                ? "bg-[#D5AD3F] text-[#092F26] hover:bg-[#E7CB78]"
                                : "bg-[#092F26] text-[#FAF8F1] hover:bg-[#006B4B]"
                            }`}
                          >
                            Book Consultation
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 – VIP & INTERNATIONAL RECOGNITION
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#092F26] text-[#FAF8F1] py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(213,173,63,0.12),transparent_48%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <RevealSection className="lg:col-span-5 space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E7CB78]">
                VIP &amp; International Positioning
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight">
                Guidance Beyond Boundaries. A Vision for Every Journey.
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#FAF8F1]/80 leading-relaxed">
                <p>
                  josiyar.in® – The Guru of Kaliyuga is presented as a VIP and
                  international astrology practice serving individuals from diverse
                  professional and personal backgrounds.
                </p>
                <p>
                  Its stated areas of engagement include politicians, cinema
                  personalities, cricketers, business leaders and individuals seeking
                  traditional astrological consultation across geographical boundaries.
                </p>
                <p>
                  The practice aims to provide personalised spiritual insights,
                  traditional astrological interpretations and practical remedies, with a
                  compassionate focus on individual circumstances.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href="/vip-international"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#D5AD3F] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#E7CB78] hover:bg-[#D5AD3F] hover:text-[#092F26] transition-colors"
                >
                  <span>Explore VIP &amp; International</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </RevealSection>

            <StaggerGrid className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {VIP_AUDIENCES.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.title}>
                    <div className="h-full rounded-sm bg-[#06211B]/90 border border-[#D5AD3F]/30 hover:border-[#D5AD3F]/75 p-6 transition-colors">
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#D5AD3F]/15 border border-[#D5AD3F]/40 text-[#E7CB78]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-serif text-xl font-semibold text-white">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#FAF8F1]/65 mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05 – SACRED LINEAGE (Siddhar Bogar)
      ===================================================================== */}
      <section className="bg-[#FAF8F1] py-16 sm:py-24 border-b border-[#D5AD3F]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <RevealSection className="lg:col-span-6 space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#006B4B]">
                Sacred Lineage &amp; Heritage
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#092F26] leading-tight">
                Rooted in the Wisdom of Siddhar Bogar
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#465A53] leading-relaxed">
                <p>
                  The spiritual philosophy of josiyar.in® draws inspiration from the
                  traditional wisdom associated with Siddhar Bogar, the revered Siddhar
                  connected with the sacred heritage of Palani Murugan.
                </p>
                <p>
                  According to the traditional lineage described by the practice, Siddhar
                  Bogar is associated with the creation of the Palani Murugan Navapashana
                  idol and the knowledge of rare herbs and traditional spiritual
                  practices.
                </p>
                <p>
                  The practice identifies itself with the Guru lineage of Siddhar Bogar and
                  the spiritual traditions associated with Sukrachariyar and the Sanjeevi
                  Mantra. This lineage represents the spiritual foundation behind its
                  approach to planetary interpretation, traditional remedies and personal
                  guidance.
                </p>
              </div>
              <p className="text-xs text-[#465A53] italic border-l-2 border-[#D5AD3F] pl-4">
                Historical note: References to Siddhar Bogar, Navapashana, Sukrachariyar,
                and the Sanjeevi Mantra reflect traditional Tamil spiritual narratives and
                the lineage beliefs upheld by the practice, distinct from independently
                verified historical or scientific claims.
              </p>
              <div className="pt-2">
                <Link
                  href="/lineage"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#092F26] hover:bg-[#006B4B] text-[#FAF8F1] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
                >
                  <span>Explore Our Sacred Lineage</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#E7CB78]" aria-hidden="true" />
                </Link>
              </div>
            </RevealSection>

            <RevealSection className="lg:col-span-6" delay={0.1}>
              <div className="relative aspect-[16/11] overflow-hidden rounded-sm border border-[#D5AD3F]/50 shadow-[0_24px_60px_rgba(9,47,38,0.14)]">
                <Image
                  src="/images/editorial/siddhar-lineage.jpg"
                  alt="Ancient carved South Indian granite temple mandapam colonnade bathed in golden dawn light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </RevealSection>
          </div>

          {/* 5-Step Storytelling Sequence */}
          <RevealSection>
            <div className="rounded-sm bg-[#FFFFFF] border border-[#D5AD3F]/40 p-6 sm:p-8 shadow-sm">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#006B4B] mb-6 text-center">
                Traditional Spiritual Continuum
              </p>
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {LINEAGE_SEQUENCE.map((item, idx) => (
                  <li
                    key={item.step}
                    className="relative flex items-center gap-3 rounded-sm bg-[#FAF8F1] border border-[#092F26]/10 px-4 py-4"
                  >
                    <span className="font-serif text-xl font-semibold text-[#D5AD3F]">
                      {item.step}
                    </span>
                    <span className="text-sm font-medium text-[#092F26]">
                      {item.label}
                    </span>
                    {idx < LINEAGE_SEQUENCE.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="hidden lg:block h-4 w-4 text-[#D5AD3F] ml-auto shrink-0"
                      />
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06 – PLANETARY PHILOSOPHY (Venus & Rahu)
      ===================================================================== */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <RevealSection className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative aspect-square max-w-md mx-auto overflow-hidden rounded-sm border border-[#D5AD3F]/45 bg-[#092F26] shadow-[0_24px_60px_rgba(9,47,38,0.16)]">
                <Image
                  src="/images/editorial/planetary-philosophy.jpg"
                  alt="Burnished gold planetary orbital sculpture cradling pearl-gold Venus and dark emerald Rahu spheres"
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#092F26]/95 via-[#092F26]/70 to-transparent p-5 flex items-center justify-between text-xs">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#E7CB78]">
                      Sukra (Venus)
                    </span>
                    <span className="text-white font-medium">Guru of Kaliyuga</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#E7CB78]">
                      Rahu
                    </span>
                    <span className="text-white font-medium">King of Kaliyuga</span>
                  </div>
                </div>
              </div>
            </RevealSection>

            <RevealSection className="lg:col-span-7 order-1 lg:order-2 space-y-6" delay={0.1}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#006B4B]">
                Planetary Philosophy
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#092F26] leading-tight">
                Understanding the Planetary Influences of Kaliyuga
              </h2>
              <div className="space-y-4 text-base text-[#465A53] leading-relaxed">
                <p>
                  The spiritual philosophy of josiyar.in® places particular emphasis on the
                  traditional astrological significance of Venus (Sukra) and Rahu.
                </p>
                <p>
                  Within the practice&apos;s stated philosophy, Venus is associated with
                  the Guru of Kaliyuga, while Rahu is associated with the King of
                  Kaliyuga. This philosophy forms part of its approach to understanding
                  planetary influences, traditional horoscope interpretations and spiritual
                  remedies.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-sm bg-[#FAF8F1] border border-[#D5AD3F]/40 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#006B4B]">
                    Venus (Sukra)
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#092F26]">
                    Guru of Kaliyuga
                  </h3>
                  <p className="mt-2 text-sm text-[#465A53]">
                    Traditionally linked with harmony, discernment, relational grace,
                    refinement, and balanced stewardship.
                  </p>
                </div>
                <div className="rounded-sm bg-[#092F26] border border-[#D5AD3F]/40 p-5 text-[#FAF8F1]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E7CB78]">
                    Rahu
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
                    King of Kaliyuga
                  </h3>
                  <p className="mt-2 text-sm text-[#FAF8F1]/80">
                    Traditionally viewed in relation to ambition, modernity, rapid change,
                    and cross-border horizons.
                  </p>
                </div>
              </div>

              <p className="text-xs text-[#465A53]">
                These symbolic planetary associations form part of traditional spiritual
                philosophy and are not presented as empirical scientific mechanisms.
              </p>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07 – AREAS OF EXPERTISE (10 Dedicated Service Categories)
      ===================================================================== */}
      <section className="bg-[#F4F5F1] py-16 sm:py-24 border-t border-[#092F26]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#006B4B]">
                Areas of Expertise
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#092F26] leading-tight">
                Our Specialised Areas of Astrological Knowledge
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#092F26] hover:text-[#006B4B] shrink-0"
            >
              <span>All Ten Consultation Disciplines</span>
              <ArrowRight className="h-4 w-4 text-[#D5AD3F]" aria-hidden="true" />
            </Link>
          </RevealSection>

          <StaggerGrid className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {ASTROLOGY_SERVICES.map((service, idx) => (
              <StaggerItem key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col justify-between rounded-sm bg-[#FFFFFF] border border-[#092F26]/12 hover:border-[#D5AD3F] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(9,47,38,0.08)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-lg font-semibold text-[#D5AD3F]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 text-[#006B4B] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
                      />
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-[#092F26] group-hover:text-[#006B4B] transition-colors">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#465A53] leading-relaxed">
                      {service.summary}
                    </p>
                  </div>
                  <span className="mt-5 pt-3 border-t border-[#092F26]/10 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#006B4B]">
                    View Service Details
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* =====================================================================
          SECTION 08 – SACRED REMEDIES
      ===================================================================== */}
      <section className="bg-[#092F26] text-[#FAF8F1] py-16 sm:py-24 border-t border-[#D5AD3F]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <RevealSection className="lg:col-span-5 space-y-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E7CB78]">
                Sacred Remedies
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight">
                Traditional Wisdom. Personalised Remedies. Spiritual Alignment.
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#FAF8F1]/80 leading-relaxed">
                <p>
                  josiyar.in® follows an approach to remedies inspired by the sacred wisdom
                  associated with Siddhar Bogar and traditional Vedic astrological
                  practices.
                </p>
                <p>
                  The remedies are presented as spiritually aligned and designed to be
                  easy to understand and incorporate into everyday life. The practice
                  focuses on personalised recommendations based on individual astrological
                  interpretations rather than treating every individual in the same way.
                </p>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-[#D5AD3F]/40">
                <Image
                  src="/images/editorial/sacred-remedies.jpg"
                  alt="Natural emerald and yellow sapphire gemstones alongside rudraksha beads and brass kalasha vessel"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div>
                <Link
                  href="/remedies"
                  className="inline-flex items-center justify-center rounded-sm bg-[#D5AD3F] hover:bg-[#E7CB78] text-[#092F26] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors"
                >
                  Explore Personal Guidance
                </Link>
              </div>
            </RevealSection>

            <StaggerGrid className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {REMEDY_PILLARS.map((remedy) => (
                <StaggerItem key={remedy.title}>
                  <div className="h-full rounded-sm bg-[#06211B]/80 border border-[#D5AD3F]/25 p-6">
                    <h3 className="font-serif text-xl font-semibold text-[#E7CB78]">
                      {remedy.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#FAF8F1]/78 leading-relaxed">
                      {remedy.detail}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 09 – WHY CHOOSE JOSIYAR.IN®
      ===================================================================== */}
      <section className="bg-[#FAF8F1] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <RevealSection className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#006B4B]">
              Why Choose {SITE_CONFIG.brandName}
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#092F26] leading-tight">
              A Personalised Approach to Traditional Astrological Guidance
            </h2>
          </RevealSection>

          <StaggerGrid className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.number}>
                  <div className="h-full rounded-sm bg-[#FFFFFF] border border-[#092F26]/12 hover:border-[#D5AD3F]/60 p-7 transition-all shadow-[0_6px_20px_rgba(9,47,38,0.04)]">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#FAF8F1] border border-[#D5AD3F]/40 text-[#006B4B]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-serif text-2xl font-semibold text-[#D5AD3F]/80">
                        {item.number}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-semibold text-[#092F26]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#465A53] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10 – CONSULTATION PROCESS
      ===================================================================== */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24 border-t border-b border-[#092F26]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <RevealSection className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#006B4B]">
              Consultation Process
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#092F26]">
              Begin Your Consultation Journey
            </h2>
          </RevealSection>

          <StaggerGrid className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CONSULTATION_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <div className="h-full rounded-sm bg-[#FAF8F1] border border-[#D5AD3F]/40 p-6 flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#006B4B] border-b border-[#D5AD3F] pb-1">
                      {item.step}
                    </span>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-[#092F26]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#465A53] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-10 text-center">
            <Link
              href="/book"
              className="inline-flex items-center justify-center rounded-sm bg-[#006B4B] hover:bg-[#092F26] text-white border border-[#D5AD3F]/70 px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              Book Your Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11 – INTERNATIONAL CONSULTATION
      ===================================================================== */}
      <section className="bg-[#092F26] text-[#FAF8F1] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <RevealSection className="lg:col-span-6 space-y-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E7CB78]">
                International Consultation
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight">
                Traditional Indian Astrological Guidance. Accessible Worldwide.
              </h2>
              <p className="text-base text-[#FAF8F1]/80 leading-relaxed">
                josiyar.in® welcomes consultation enquiries from individuals seeking
                traditional Vedic astrology and spiritual guidance across India and
                international locations.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {[
                  "India & International Enquiries",
                  "Online Consultation Sessions",
                  "Remote Appointment Coordination",
                  "Dedicated WhatsApp Communication",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 rounded-sm bg-[#06211B] border border-[#D5AD3F]/30 px-4 py-3 text-[#FAF8F1]"
                  >
                    <span
                      className="h-2 w-2 rounded-full bg-[#D5AD3F] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center rounded-sm bg-[#D5AD3F] hover:bg-[#E7CB78] text-[#092F26] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] transition-colors"
                >
                  Request Remote Session
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-sm border border-[#D5AD3F]/60 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF8F1] hover:bg-[#FAF8F1]/10 transition-colors"
                >
                  WhatsApp {SITE_CONFIG.whatsappNumberDisplay}
                </a>
              </div>
            </RevealSection>

            <RevealSection className="lg:col-span-6" delay={0.1}>
              <div className="relative rounded-sm border border-[#D5AD3F]/40 bg-[#06211B] p-4 sm:p-6">
                <div className="relative aspect-[16/10] overflow-hidden rounded-sm">
                  <Image
                    src="/images/editorial/international-globe.jpg"
                    alt="Antique brass celestial globe in a quiet architectural study overlooking dawn light"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06211B]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#E7CB78]">
                    <span className="uppercase tracking-[0.18em] font-semibold">
                      Coordinated Online &amp; WhatsApp Consultations
                    </span>
                    <span className="text-[#FAF8F1]/80">
                      India &amp; Global Time Zones
                    </span>
                  </div>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 12 – KNOWLEDGE CENTRE
      ===================================================================== */}
      <section className="bg-[#FAF8F1] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#006B4B]">
                Knowledge Centre
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#092F26]">
                Explore the Wisdom of Vedic Astrology
              </h2>
            </div>
            <Link
              href="/knowledge-centre"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#006B4B] hover:text-[#092F26] shrink-0"
            >
              <span>Browse All Articles &amp; Search</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </RevealSection>

          <KnowledgeHomePreview />
        </div>
      </section>

      {/* =====================================================================
          SECTION 13 – FREQUENTLY ASKED QUESTIONS
      ===================================================================== */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24 border-t border-[#092F26]/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <RevealSection className="text-center mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#006B4B]">
              Frequently Asked Questions
            </p>
            <h2
              id="home-faq-heading"
              className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#092F26]"
            >
              Clarity Before Your Consultation
            </h2>
          </RevealSection>

          <FaqAccordion items={HOME_FAQS} headingId="home-faq-heading" />
        </div>
      </section>

      {/* =====================================================================
          SECTION 14 – FINAL CONVERSION SECTION
      ===================================================================== */}
      <FinalCtaBanner />
    </>
  );
}
