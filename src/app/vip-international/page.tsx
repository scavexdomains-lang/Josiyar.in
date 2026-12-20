import type { Metadata } from "next";
import Link from "next/link";
import {
  Briefcase,
  Clapperboard,
  Globe2,
  Landmark,
  Lock,
  Trophy,
  Users,
} from "lucide-react";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "VIP & International Consultations",
  description:
    "Private, discreet Vedic astrology consultations for political leaders, cinema personalities, sports professionals, business leaders, international clients, and families worldwide.",
  alternates: { canonical: "/vip-international" },
};

const CLIENT_SPHERES = [
  {
    icon: Landmark,
    title: "Political Leaders",
    description:
      "Confidential traditional perspective during public service transitions, leadership responsibilities, and significant milestones.",
  },
  {
    icon: Clapperboard,
    title: "Cinema Personalities",
    description:
      "Discreet astrological reflection on creative endeavours, timing awareness, and personal equilibrium amidst public life.",
  },
  {
    icon: Trophy,
    title: "Sports Professionals",
    description:
      "Supportive traditional guidance relating to focus, resilience, career chapters, and steady mental clarity.",
  },
  {
    icon: Briefcase,
    title: "Business Leaders",
    description:
      "Executive consultations exploring commercial timing, enterprise naming numerology, partnerships, and strategic steadiness.",
  },
  {
    icon: Globe2,
    title: "International Clients",
    description:
      "Seamless remote consultations across global time zones, coordinated directly via WhatsApp for diaspora and international seekers.",
  },
  {
    icon: Users,
    title: "Individuals and Families",
    description:
      "Warm, compassionate sessions covering marriage compatibility, family harmony, education, property decisions, and personal clarity.",
  },
];

export default function VipInternationalPage() {
  return (
    <>
      <PageHero
        eyebrow="VIP & International Practice"
        title="Guidance Beyond Boundaries. A Vision for Every Journey."
        description="josiyar.in® – The Guru of Kaliyuga offers private, discreet Vedic astrological consultation for distinguished professionals, public figures, families, and international clients."
        breadcrumbs={[{ label: "VIP & International" }]}
        image="/images/editorial/international-globe.jpg"
        imageAlt="Antique brass celestial globe in a quiet emerald architectural consultation study"
        primaryCta={{ label: "Request Private Consultation", href: "/book" }}
      />

      <section className="bg-[#FAF8F1] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CLIENT_SPHERES.map((sphere) => {
              const Icon = sphere.icon;
              return (
                <article
                  key={sphere.title}
                  className="rounded-sm bg-[#FFFFFF] border border-[#D5AD3F]/35 p-7 shadow-sm"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#092F26] text-[#E7CB78]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-serif text-2xl font-semibold text-[#092F26]">
                    {sphere.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#465A53] leading-relaxed">
                    {sphere.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Confidentiality & Remote Coordination */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-sm bg-[#092F26] text-[#FAF8F1] p-8 sm:p-12 border border-[#D5AD3F]/40">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E7CB78]">
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>Private &amp; Remote Coordination</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
                How International &amp; VIP Appointments Are Coordinated
              </h2>
              <p className="text-sm sm:text-base text-[#FAF8F1]/80 leading-relaxed">
                Every enquiry is handled directly through our private WhatsApp
                coordination desk ({SITE_CONFIG.whatsappNumberDisplay}). We do not operate
                unverified overseas branches or expose client identities—instead, sessions
                are scheduled thoughtfully around your local time zone via online video,
                phone, or WhatsApp consultation.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                href="/book"
                className="inline-flex items-center justify-center rounded-sm bg-[#D5AD3F] hover:bg-[#E7CB78] text-[#092F26] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors"
              >
                Begin Step-by-Step Booking
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-sm border border-[#D5AD3F]/60 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#FAF8F1]/10 transition-colors"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
