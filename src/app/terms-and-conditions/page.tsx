import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing use of https://josiyar.in/ and traditional Vedic astrology consultation enquiries.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Terms"
        title="Terms & Conditions"
        description="Terms governing access to josiyar.in® and our traditional astrology consultation enquiry services."
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />

      <section className="bg-[#FAF8F1] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-sm bg-white border border-[#D5AD3F]/35 p-7 sm:p-10 space-y-6 text-sm sm:text-base text-[#465A53] leading-relaxed">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                1. Acceptance of Terms
              </h2>
              <p className="mt-2">
                By accessing {SITE_CONFIG.siteUrl} or submitting a consultation enquiry to{" "}
                {SITE_CONFIG.brandName}, you agree to these Terms &amp; Conditions, our
                Privacy Policy, Consultation Policy, and Astrology Disclaimer.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                2. Nature of Services
              </h2>
              <p className="mt-2">
                All services described on this website—including Vedic astrology,
                numerology, Prasanna astrology, traditional gemology, Face Reading
                Prasannam, and spiritual remedies—are traditional spiritual and
                interpretive practices. Predictions, timelines, and remedies are not
                guaranteed outcomes.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                3. Appointment Requests &amp; Confirmation
              </h2>
              <p className="mt-2">
                Submitting the online booking form generates a WhatsApp enquiry message
                addressed to {SITE_CONFIG.whatsappNumberDisplay}. Opening WhatsApp does
                not confirm an appointment; you must send the message, and our team must
                confirm availability separately.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                4. Intellectual Property
              </h2>
              <p className="mt-2">
                The {SITE_CONFIG.brandName} name, logo, descriptor (&ldquo;The Guru of
                Kaliyuga&rdquo;), editorial content, and design elements are proprietary
                brand assets and may not be reproduced or misused without permission.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                5. Personal Responsibility
              </h2>
              <p className="mt-2">
                Clients remain solely responsible for their personal, medical, legal,
                financial, and relationship choices. Consultations never substitute for
                qualified healthcare, psychological, legal, or financial counsel.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
