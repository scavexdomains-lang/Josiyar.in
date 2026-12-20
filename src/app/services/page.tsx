import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";
import { PageHero } from "@/components/PageHero";
import { ASTROLOGY_SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Astrology Services – Ten Specialised Areas of Expertise",
  description:
    "Explore all ten astrology consultation services at josiyar.in®: Vedic Numerology, Prasanna Astrology, Gemology, Psychology, Face Reading Prasannam, Marriage, Career & Business, Love, Wealth & Property, and Health Astrology.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Areas of Expertise"
        title="Our Specialised Areas of Astrological Knowledge"
        description="Ten focused Vedic consultation disciplines designed to bring spiritual clarity, traditional perspective, and practical guidance to important life decisions."
        breadcrumbs={[{ label: "Astrology Services" }]}
        image="/images/editorial/vedic-manuscripts.jpg"
        imageAlt="Traditional South Indian palm-leaf manuscripts beside a brass oil lamp"
        primaryCta={{ label: "Book a Private Consultation", href: "/book" }}
      />

      <section className="bg-[#FAF8F1] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ASTROLOGY_SERVICES.map((service, idx) => (
              <article
                key={service.slug}
                className="group rounded-sm bg-[#FFFFFF] border border-[#092F26]/12 hover:border-[#D5AD3F] overflow-hidden shadow-sm transition-all flex flex-col sm:flex-row"
              >
                <div className="relative sm:w-2/5 aspect-[16/10] sm:aspect-auto shrink-0 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-sm bg-[#092F26]/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#E7CB78]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#006B4B]">
                      {service.categoryLabel}
                    </p>
                    <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#092F26] group-hover:text-[#006B4B] transition-colors">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-sm text-[#465A53] leading-relaxed">
                      {service.summary}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#092F26]/10 flex items-center justify-between gap-3">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#006B4B] hover:text-[#092F26]"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/book?service=${encodeURIComponent(service.categoryLabel)}`}
                      className="text-xs font-semibold text-[#092F26] underline underline-offset-4 hover:text-[#006B4B]"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
