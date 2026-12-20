import type { Metadata } from "next";
import { Suspense } from "react";
import { ShieldCheck, Globe2, MessageSquare } from "lucide-react";
import { BookPageClient } from "@/components/BookPageClient";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book a Private Consultation",
  description:
    "Schedule your private Vedic astrology, numerology, Prasanna, or gemology consultation with josiyar.in® – The Guru of Kaliyuga via our five-step WhatsApp booking workflow.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <>
      <PageHero
        eyebrow="Appointment Request"
        title="Book a Private Consultation"
        description="Complete the five-step booking request below to format your consultation and birth details for direct review on WhatsApp (+91 93630 65266)."
        breadcrumbs={[{ label: "Book a Consultation" }]}
      />

      <section className="bg-[#FAF8F1] py-12 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-10">
          <Suspense
            fallback={
              <div className="rounded-md bg-white border border-[#D5AD3F]/30 p-10 text-center text-sm text-[#465A53]">
                Loading appointment booking form…
              </div>
            }
          >
            <BookPageClient />
          </Suspense>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-sm bg-white border border-[#092F26]/12 p-5">
              <MessageSquare className="h-5 w-5 text-[#006B4B]" aria-hidden="true" />
              <h2 className="mt-3 font-serif text-xl font-semibold text-[#092F26]">
                Direct WhatsApp Handoff
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#465A53]">
                Your details open in WhatsApp addressed to{" "}
                {SITE_CONFIG.whatsappNumberDisplay}. You must send the message to
                initiate review.
              </p>
            </div>
            <div className="rounded-sm bg-white border border-[#092F26]/12 p-5">
              <ShieldCheck className="h-5 w-5 text-[#006B4B]" aria-hidden="true" />
              <h2 className="mt-3 font-serif text-xl font-semibold text-[#092F26]">
                Subject to Availability
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#465A53]">
                Slots are confirmed separately after coordination review—opening WhatsApp
                does not automatically confirm a time slot.
              </p>
            </div>
            <div className="rounded-sm bg-white border border-[#092F26]/12 p-5">
              <Globe2 className="h-5 w-5 text-[#006B4B]" aria-hidden="true" />
              <h2 className="mt-3 font-serif text-xl font-semibold text-[#092F26]">
                Private &amp; Local Formatting
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#465A53]">
                Submitted birth details are formatted in your browser with your consent
                and are never published or exposed publicly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
