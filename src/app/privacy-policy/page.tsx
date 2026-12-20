import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for josiyar.in® – The Guru of Kaliyuga: confidential treatment of consultation and birth details, browser-local booking formatting, and WhatsApp consent.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Trust & Confidentiality"
        title="Privacy Policy"
        description="How josiyar.in® protects your personal details, birth data, and consultation confidentiality."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="bg-[#FAF8F1] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-sm bg-white border border-[#D5AD3F]/35 p-7 sm:p-10 space-y-6 text-sm sm:text-base text-[#465A53] leading-relaxed">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                1. Commitment to Confidentiality
              </h2>
              <p className="mt-2">
                {SITE_CONFIG.brandName} treats all personal, family, professional, and
                birth-related information shared during appointment requests and
                consultations with strict confidentiality. We never publish client
                identities, birth charts, enquiries, or photographs publicly.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                2. Information Collected During Booking
              </h2>
              <p className="mt-2">
                When you use our booking or enquiry forms, you may enter your name,
                WhatsApp number, optional email address, country and city, preferred
                appointment details, birth information (date, optional time, and place of
                birth), and your consultation questions.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                3. Local Formatting &amp; WhatsApp Consent
              </h2>
              <p className="mt-2">
                Our website formats your submitted booking summary locally in your
                browser without exposing booking records on any public server or
                directory. Your personal and birth details are transmitted through
                WhatsApp ({SITE_CONFIG.whatsappNumberDisplay}) only after you explicitly
                provide consent and choose to send the prefilled WhatsApp message.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                4. Purpose of Use
              </h2>
              <p className="mt-2">
                Information shared via WhatsApp is used solely to coordinate appointment
                availability, prepare astrological or numerological interpretations, and
                deliver the requested consultation. We do not sell or rent personal
                information to third parties.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                5. Third-Party Platform Notice
              </h2>
              <p className="mt-2">
                Because appointment communication takes place over WhatsApp, messages sent
                through WhatsApp are also subject to WhatsApp&apos;s own platform privacy
                and encryption terms.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
