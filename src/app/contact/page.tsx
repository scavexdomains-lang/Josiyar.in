import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, Globe2, MessageCircle } from "lucide-react";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact – Consultation & International Enquiries",
  description:
    "Contact josiyar.in® – The Guru of Kaliyuga for private Vedic astrology consultations, business enquiries, and international appointment coordination via WhatsApp (+91 93630 65266).",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & Coordination"
        title="Connect with josiyar.in®"
        description="Direct consultation bookings, business enquiries, and international scheduling coordination via our official WhatsApp desk."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="bg-[#FAF8F1] py-14 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Direct Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-sm bg-[#092F26] text-[#FAF8F1] border border-[#D5AD3F]/45 p-7 space-y-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E7CB78]">
                  Primary WhatsApp Desk
                </p>
                <h2 className="font-serif text-3xl font-semibold text-white">
                  {SITE_CONFIG.whatsappNumberDisplay}
                </h2>
                <p className="text-sm text-[#FAF8F1]/80 leading-relaxed">
                  All private consultation requests, appointment confirmations, and
                  international time-zone coordination are handled exclusively through
                  our verified WhatsApp channel.
                </p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#D5AD3F] hover:bg-[#E7CB78] text-[#092F26] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.15em] transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#092F26]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="rounded-sm bg-white border border-[#092F26]/12 p-6 space-y-4">
                <div className="flex items-start gap-3.5">
                  <Briefcase className="h-5 w-5 text-[#006B4B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#092F26]">
                      Business &amp; VIP Enquiries
                    </h3>
                    <p className="text-sm text-[#465A53] mt-1">
                      Select &ldquo;Business / VIP Enquiry&rdquo; in the form alongside
                      or schedule directly through our 5-step booking page.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 pt-3 border-t border-[#092F26]/10">
                  <Globe2 className="h-5 w-5 text-[#006B4B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#092F26]">
                      International Consultations
                    </h3>
                    <p className="text-sm text-[#465A53] mt-1">
                      Online video, phone, and WhatsApp sessions are coordinated across
                      international time zones by prior appointment.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 pt-3 border-t border-[#092F26]/10">
                  <MessageCircle className="h-5 w-5 text-[#006B4B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#092F26]">
                      Full Appointment Booking
                    </h3>
                    <p className="text-sm text-[#465A53] mt-1">
                      Ready to submit birth details and preferred slot?{" "}
                      <Link
                        href="/book"
                        className="font-semibold text-[#006B4B] underline underline-offset-4"
                      >
                        Go to the 5-Step Booking Form
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Enquiry Form */}
            <div className="lg:col-span-7 rounded-sm bg-white border border-[#D5AD3F]/35 p-6 sm:p-9 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#006B4B]">
                Direct Enquiry Form
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#092F26]">
                Consultation, Business &amp; International Enquiries
              </h2>
              <p className="mt-2 mb-6 text-sm text-[#465A53]">
                Official Website: https://josiyar.in/ — Enquiries are formatted directly
                for WhatsApp communication without public exposure.
              </p>
              <ContactEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
