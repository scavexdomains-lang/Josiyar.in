import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  HelpCircle,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";
import { ASTROLOGY_SERVICES, getServiceBySlug, type AstrologyService } from "@/data/services";
import { SITE_CONFIG } from "@/lib/constants";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return ASTROLOGY_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: `${service.summary} Book a confidential consultation with josiyar.in® – The Guru of Kaliyuga.`,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | ${SITE_CONFIG.brandName}`,
      description: service.summary,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

function ServiceUniqueHero({ service }: { service: AstrologyService }) {
  const bookingUrl = `/book?service=${encodeURIComponent(service.categoryLabel)}`;

  if (service.heroVariant === "ivory-framed") {
    return (
      <section className="bg-[#FAF8F1] border-b border-[#D5AD3F]/40 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Astrology Services", href: "/services" },
              { label: service.shortTitle },
            ]}
            tone="light"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mt-4">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block rounded-full border border-[#D5AD3F] bg-white px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#006B4B]">
                {service.accentNote}
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#092F26] leading-[1.12]">
                {service.title}
              </h1>
              <p className="text-lg font-serif italic text-[#006B4B]">{service.tagline}</p>
              <p className="text-base text-[#465A53] leading-relaxed">{service.summary}</p>
              <div className="pt-2">
                <Link
                  href={bookingUrl}
                  className="inline-flex items-center justify-center rounded-sm bg-[#092F26] hover:bg-[#006B4B] text-[#FAF8F1] border border-[#D5AD3F]/60 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
                >
                  Book {service.shortTitle} Consultation
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="p-3 bg-white rounded-sm border border-[#D5AD3F]/50 shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (service.heroVariant === "dark-emerald-arch") {
    return (
      <section className="relative overflow-hidden bg-[#06211B] text-[#FAF8F1] py-14 sm:py-20 border-b border-[#D5AD3F]/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <Breadcrumbs
              items={[
                { label: "Astrology Services", href: "/services" },
                { label: service.shortTitle },
              ]}
              tone="dark"
            />
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E7CB78]">
              {service.accentNote}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-white leading-[1.1]">
              {service.title}
            </h1>
            <p className="text-base sm:text-lg text-[#FAF8F1]/80 leading-relaxed max-w-2xl">
              {service.summary}
            </p>
            <div className="pt-3 flex flex-wrap gap-4">
              <Link
                href={bookingUrl}
                className="inline-flex items-center justify-center rounded-sm bg-[#D5AD3F] hover:bg-[#E7CB78] text-[#092F26] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors"
              >
                Book Consultation
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-sm border border-[#D5AD3F]/50 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F1] hover:bg-[#FAF8F1]/10"
              >
                All Services
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm aspect-[4/5] overflow-hidden rounded-t-full border-2 border-[#D5AD3F]/55 shadow-2xl">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (service.heroVariant === "celestial-inset") {
    return (
      <section className="relative overflow-hidden bg-gradient-to-b from-[#092F26] to-[#06211B] text-[#FAF8F1] py-14 sm:py-20 border-b border-[#D5AD3F]/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center space-y-6">
          <div className="flex justify-center">
            <Breadcrumbs
              items={[
                { label: "Astrology Services", href: "/services" },
                { label: service.shortTitle },
              ]}
              tone="dark"
            />
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E7CB78]">
            {service.accentNote}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white max-w-4xl mx-auto leading-[1.1]">
            {service.title}
          </h1>
          <p className="text-base sm:text-lg text-[#FAF8F1]/80 max-w-2xl mx-auto">
            {service.summary}
          </p>
          <div className="pt-2">
            <Link
              href={bookingUrl}
              className="inline-flex items-center justify-center rounded-sm bg-[#D5AD3F] hover:bg-[#E7CB78] text-[#092F26] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors"
            >
              Book {service.shortTitle}
            </Link>
          </div>
          <div className="pt-6 max-w-4xl mx-auto">
            <div className="relative aspect-[16/8] overflow-hidden rounded-sm border border-[#D5AD3F]/50 shadow-2xl">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (service.heroVariant === "heritage-column") {
    return (
      <section className="bg-[#F4F5F1] border-b border-[#092F26]/15 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border-2 border-[#092F26] shadow-[12px_12px_0_#D5AD3F]">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
            <Breadcrumbs
              items={[
                { label: "Astrology Services", href: "/services" },
                { label: service.shortTitle },
              ]}
              tone="light"
            />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#006B4B]">
              {service.accentNote}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#092F26] leading-[1.12]">
              {service.title}
            </h1>
            <p className="text-base sm:text-lg text-[#465A53] leading-relaxed">
              {service.summary}
            </p>
            <div className="pt-2">
              <Link
                href={bookingUrl}
                className="inline-flex items-center justify-center rounded-sm bg-[#006B4B] hover:bg-[#092F26] text-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                Schedule Private Session
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Default: split-editorial
  return (
    <section className="bg-[#092F26] text-[#FAF8F1] border-b border-[#D5AD3F]/40 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <Breadcrumbs
            items={[
              { label: "Astrology Services", href: "/services" },
              { label: service.shortTitle },
            ]}
            tone="dark"
          />
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E7CB78]">
            {service.accentNote}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white leading-[1.12]">
            {service.title}
          </h1>
          <p className="font-serif italic text-xl text-[#E7CB78]">{service.tagline}</p>
          <p className="text-base text-[#FAF8F1]/80 leading-relaxed max-w-2xl">
            {service.summary}
          </p>
          <div className="pt-2">
            <Link
              href={bookingUrl}
              className="inline-flex items-center justify-center rounded-sm bg-[#D5AD3F] hover:bg-[#E7CB78] text-[#092F26] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors"
            >
              Book Consultation
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[#D5AD3F]/50 shadow-2xl">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = service.relatedSlugs
    .map((rSlug) => getServiceBySlug(rSlug))
    .filter((s): s is AstrologyService => Boolean(s));

  const bookingUrl = `/book?service=${encodeURIComponent(service.categoryLabel)}`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Astrology Services",
        item: `${SITE_CONFIG.siteUrl}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.shortTitle,
        item: `${SITE_CONFIG.siteUrl}/services/${service.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <ServiceUniqueHero service={service} />

      {/* Detailed Content */}
      <section className="bg-[#FAF8F1] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-16">
          {/* Introduction */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#006B4B]">
                Introduction
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#092F26]">
                Perspective &amp; Approach
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-4 text-base text-[#465A53] leading-relaxed">
              {service.introduction.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div className="gold-rule" />

          {/* Scope of Consultation */}
          <div className="space-y-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#006B4B]">
                Scope of Consultation
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#092F26]">
                {service.scope.heading}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.scope.points.map((point) => (
                <div
                  key={point.title}
                  className="rounded-sm bg-white border border-[#D5AD3F]/35 p-6 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 text-[#006B4B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#092F26]">
                        {point.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#465A53] leading-relaxed">
                        {point.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Common Concerns & Preparation */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-sm bg-white border border-[#092F26]/12 p-7 space-y-4">
              <div className="flex items-center gap-2.5 text-[#006B4B]">
                <HelpCircle className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                  Common Questions Addressed
                </h2>
              </div>
              <ul className="space-y-3 text-sm text-[#465A53]">
                {service.commonQuestions.map((q) => (
                  <li key={q} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#D5AD3F] shrink-0"
                    />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm bg-[#092F26] text-[#FAF8F1] border border-[#D5AD3F]/40 p-7 space-y-4">
              <div className="flex items-center gap-2.5 text-[#E7CB78]">
                <ClipboardList className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-semibold text-white">
                  What to Prepare Before Booking
                </h2>
              </div>
              <ul className="space-y-3 text-sm text-[#FAF8F1]/85">
                {service.clientPreparation.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#E7CB78] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* How Consultation Works */}
          <div className="space-y-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#006B4B]">
                Consultation Process
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#092F26]">
                How the Consultation Works
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.consultationProcess.map((step) => (
                <div
                  key={step.step}
                  className="rounded-sm bg-white border border-[#D5AD3F]/35 p-5"
                >
                  <span className="font-serif text-2xl font-semibold text-[#D5AD3F]">
                    {step.step}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#092F26]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#465A53] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Important Limitations & Disclaimers */}
          <div className="rounded-sm bg-[#FFFDF7] border border-[#D5AD3F]/60 p-6 sm:p-8 flex flex-col sm:flex-row gap-5 items-start">
            <AlertTriangle className="h-6 w-6 text-[#D5AD3F] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                Important Limitations &amp; Disclaimers
              </h2>
              <ul className="space-y-2 text-sm text-[#465A53] list-disc pl-5">
                {service.limitations.map((lim) => (
                  <li key={lim}>{lim}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Service FAQs */}
          <div className="max-w-4xl space-y-6">
            <h2
              id="service-faq-heading"
              className="font-serif text-3xl font-semibold text-[#092F26]"
            >
              {service.shortTitle} — Frequently Asked Questions
            </h2>
            <FaqAccordion items={service.faqs} headingId="service-faq-heading" />
          </div>

          {/* Direct Booking Callout */}
          <div className="rounded-sm bg-[#006B4B] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#D5AD3F]/50">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E7CB78]">
                Private Consultation
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold">
                Ready to Book {service.shortTitle}?
              </h2>
              <p className="mt-2 text-sm text-white/85 max-w-xl">
                Submit your appointment preferences and birth details through our
                WhatsApp booking workflow (+91 93630 65266).
              </p>
            </div>
            <Link
              href={bookingUrl}
              className="inline-flex items-center justify-center rounded-sm bg-[#D5AD3F] hover:bg-[#E7CB78] text-[#092F26] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] shrink-0 transition-colors"
            >
              Book Consultation Now
            </Link>
          </div>

          {/* Related Services */}
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-semibold text-[#092F26]">
              Related Consultation Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group rounded-sm bg-white border border-[#092F26]/12 hover:border-[#D5AD3F] p-6 transition-all flex flex-col justify-between"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#006B4B]">
                      {rel.categoryLabel}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-[#092F26] group-hover:text-[#006B4B]">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#465A53]">{rel.summary}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#006B4B]">
                    <span>Explore Service</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
