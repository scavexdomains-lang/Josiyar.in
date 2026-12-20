import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/constants";
import { CurrentYear } from "./CurrentYear";
import { WhatsAppIcon } from "./WhatsAppFloat";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About the Guru", href: "/about" },
  { label: "Sacred Lineage", href: "/lineage" },
  { label: "Sacred Remedies", href: "/remedies" },
  { label: "VIP & International", href: "/vip-international" },
  { label: "Knowledge Centre", href: "/knowledge-centre" },
];

const SERVICE_LINKS = [
  { label: "Vedic Numerology", href: "/services/vedic-numerology" },
  { label: "Prasanna Astrology", href: "/services/prasanna-astrology" },
  { label: "Gemology", href: "/services/gemology" },
  { label: "Marriage Consultation", href: "/services/marriage-consultation" },
  { label: "Career & Business", href: "/services/career-business-astrology" },
  { label: "Love & Relationships", href: "/services/love-relationships" },
  { label: "Wealth & Property", href: "/services/wealth-property-astrology" },
  { label: "Health Astrology", href: "/services/health-astrology" },
  { label: "Psychology", href: "/services/psychology" },
  { label: "Face Reading Prasannam", href: "/services/face-reading-prasannam" },
];

export function Footer() {
  return (
    <footer className="bg-[#092F26] text-[#FAF8F1] border-t border-[#D5AD3F]/35">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1 - Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-flex rounded-sm bg-[#FAF8F1] px-4 py-2.5 border border-[#D5AD3F]/50 shadow-sm"
              aria-label="josiyar.in® Home"
            >
              <Image
                src={SITE_CONFIG.logoPath}
                alt="josiyar.in® — The Guru of Kaliyuga"
                width={3725}
                height={1443}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <div>
              <p className="font-serif text-xl font-semibold text-[#FAF8F1] tracking-wide">
                josiyar.in®
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E7CB78] mt-1">
                The Guru of Kaliyuga
              </p>
            </div>

            <p className="text-sm text-[#FAF8F1]/75 leading-relaxed max-w-sm">
              A Vedic astrology practice offering traditional astrological consultation,
              numerology, spiritual guidance and personalised remedies for clients in India
              and across international locations.
            </p>
          </div>

          {/* Column 2 - Explore */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7CB78] pb-3 border-b border-[#D5AD3F]/25">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#FAF8F1]/80 hover:text-[#E7CB78] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7CB78] pb-3 border-b border-[#D5AD3F]/25">
              Services
            </h2>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#FAF8F1]/80 hover:text-[#E7CB78] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7CB78] pb-3 border-b border-[#D5AD3F]/25">
              Contact
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#FAF8F1] hover:text-[#E7CB78] transition-colors font-medium"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366] shrink-0" />
                  <span>WhatsApp: {SITE_CONFIG.whatsappNumberDisplay}</span>
                </a>
              </li>
              <li>
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center rounded-sm bg-[#D5AD3F] hover:bg-[#E7CB78] text-[#092F26] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  Book a Consultation
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#FAF8F1]/80 hover:text-[#E7CB78] transition-colors"
                >
                  Contact Us &amp; Enquiries
                </Link>
              </li>
              <li>
                <Link
                  href="/consultation-policy"
                  className="text-[#FAF8F1]/80 hover:text-[#E7CB78] transition-colors"
                >
                  Consultation Policy
                </Link>
              </li>
            </ul>
            <p className="text-xs text-[#FAF8F1]/60 leading-relaxed pt-1">
              Consultations are offered by scheduled appointment only and remain subject to
              availability.
            </p>
          </div>
        </div>

        {/* Gold Divider & Bottom Bar */}
        <div className="gold-rule mt-12 mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F1]/70">
          <p>
            &copy; <CurrentYear /> josiyar.in®. All Rights Reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-[#E7CB78] transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-[#D5AD3F]/50">
              |
            </span>
            <Link href="/terms-and-conditions" className="hover:text-[#E7CB78] transition-colors">
              Terms &amp; Conditions
            </Link>
            <span aria-hidden="true" className="text-[#D5AD3F]/50">
              |
            </span>
            <Link href="/consultation-policy" className="hover:text-[#E7CB78] transition-colors">
              Consultation Policy
            </Link>
            <span aria-hidden="true" className="text-[#D5AD3F]/50">
              |
            </span>
            <Link href="/disclaimer" className="hover:text-[#E7CB78] transition-colors">
              Disclaimer
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
