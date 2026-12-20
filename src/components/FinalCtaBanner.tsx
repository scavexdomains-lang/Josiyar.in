import Link from "next/link";
import { buildWhatsAppUrl } from "@/lib/constants";
import { WhatsAppIcon } from "./WhatsAppFloat";

export function FinalCtaBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#092F26] via-[#06211B] to-[#004A35] text-[#FAF8F1] border-t border-[#D5AD3F]/40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full border border-[#D5AD3F]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[380px] rounded-full border border-[#D5AD3F]/10"
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 py-16 sm:py-24 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E7CB78]">
          Private Consultation Enquiry
        </p>
        <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-semibold text-white leading-tight">
          Your Journey Towards Clarity Begins Here.
        </h2>
        <p className="mt-5 text-base sm:text-lg text-[#FAF8F1]/80 leading-relaxed max-w-2xl mx-auto">
          Every individual has unique questions, circumstances and aspirations. Begin a
          personalised consultation with josiyar.in® and explore traditional astrological
          insights and spiritual guidance for the important decisions in your life.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/book"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-sm bg-[#D5AD3F] hover:bg-[#E7CB78] text-[#092F26] px-7 py-4 min-h-[50px] text-xs font-bold uppercase tracking-[0.16em] shadow-lg transition-colors"
          >
            Book a Private Consultation
          </Link>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-sm border border-[#D5AD3F]/70 bg-[#FAF8F1]/5 hover:bg-[#FAF8F1]/15 text-white px-7 py-4 min-h-[50px] text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
