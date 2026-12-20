export const SITE_CONFIG = {
  brandName: "josiyar.in®",
  descriptor: "THE GURU OF KALIYUGA",
  positioning: "VIP & International Vedic Scientific Astrologer",
  tagline: "A Heritage of Spiritual Wisdom. A Vision Beyond Boundaries.",
  siteUrl: "https://josiyar.in",
  whatsappNumberDisplay: "+91 93630 65266",
  whatsappNumberE164: "919363065266",
  whatsappBaseUrl: "https://wa.me/919363065266",
  logoPath: "/images/brand/josiyar-logo.png",
  emblemPath: "/images/brand/josiyar-emblem.png",
} as const;

export function buildWhatsAppUrl(message?: string): string {
  if (!message) {
    return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(
      "Namaste josiyar.in®, I would like to enquire about booking a private astrology consultation."
    )}`;
  }
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About the Guru", href: "/about" },
  { label: "Our Lineage", href: "/lineage" },
  { label: "Astrology Services", href: "/services", hasDropdown: true },
  { label: "Sacred Remedies", href: "/remedies" },
  { label: "VIP & International", href: "/vip-international" },
  { label: "Knowledge Centre", href: "/knowledge-centre" },
  { label: "Contact", href: "/contact" },
] as const;

export const DISCIPLINE_STRIP = [
  "VEDIC ASTROLOGY",
  "NUMEROLOGY",
  "PRASANNA",
  "GEMOLOGY",
  "SPIRITUAL REMEDIES",
] as const;
