import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Consultation Policy",
  description:
    "Appointment coordination, WhatsApp booking workflow, rescheduling, and client privacy standards at josiyar.in®.",
  alternates: { canonical: "/consultation-policy" },
};

export default function ConsultationPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Appointment Standards"
        title="Consultation Policy"
        description="Clear guidelines on appointment booking, availability confirmation, consultation modes, and ethical standards."
        breadcrumbs={[{ label: "Consultation Policy" }]}
      />

      <section className="bg-[#FAF8F1] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-sm bg-white border border-[#D5AD3F]/35 p-7 sm:p-10 space-y-6 text-sm sm:text-base text-[#465A53] leading-relaxed">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                1. How Appointments Are Requested &amp; Confirmed
              </h2>
              <p className="mt-2">
                Consultation requests submitted via {SITE_CONFIG.siteUrl}/book prepare a
                formatted message for WhatsApp ({SITE_CONFIG.whatsappNumberDisplay}).
                Confirmation is not automatic: clients must send the message inside
                WhatsApp, and our coordination desk confirms available slots separately.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                2. Consultation Modes
              </h2>
              <p className="mt-2">
                Clients may request Online Consultations, Phone Consultations, WhatsApp
                Consultations, or In-Person Consultations (strictly subject to
                availability and prior scheduling).
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                3. Accuracy of Birth Details
              </h2>
              <p className="mt-2">
                Traditional horoscope and gemology interpretations rely on accurate date,
                time, and place of birth. Where exact birth times are uncertain, clients
                should inform us openly so Prasanna or numerological frameworks can be
                used appropriately.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#092F26]">
                4. Ethical Practice &amp; Non-Coercion
              </h2>
              <p className="mt-2">
                josiyar.in® conducts every consultation with compassion, honesty, and
                dignity. We do not use fear-based tactics, fabricate threats, or promise
                miraculous outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
