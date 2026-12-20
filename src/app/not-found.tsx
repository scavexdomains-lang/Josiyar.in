import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG } from "@/lib/constants";

export default function NotFound() {
  return (
    <section className="bg-[#FAF8F1] py-20 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center space-y-6">
        <div className="flex justify-center">
          <Image
            src={SITE_CONFIG.emblemPath}
            alt="josiyar.in® emblem"
            width={88}
            height={88}
            className="h-20 w-20 object-contain"
          />
        </div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#006B4B]">
          Page Not Found — 404
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#092F26]">
          The Requested Page Could Not Be Located
        </h1>
        <p className="text-base text-[#465A53] leading-relaxed">
          The pathway you followed may have moved. Return to the josiyar.in® homepage,
          browse our ten astrology services, or proceed directly to book a private
          consultation.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-sm bg-[#092F26] hover:bg-[#006B4B] text-[#FAF8F1] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
          >
            Return to Homepage
          </Link>
          <Link
            href="/book"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-sm border border-[#D5AD3F] bg-white hover:bg-[#FAF8F1] text-[#092F26] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
          >
            Book a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
