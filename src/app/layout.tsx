import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#092F26",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "josiyar.in® – The Guru of Kaliyuga | VIP & International Vedic Scientific Astrologer",
    template: "%s | josiyar.in® – The Guru of Kaliyuga",
  },
  description:
    "josiyar.in® – The Guru of Kaliyuga is India's VIP & International Vedic Scientific Astrologer offering traditional Vedic astrology, numerology, Prasanna, gemology, and personalised spiritual remedies.",
  keywords: [
    "VIP astrologer in India",
    "International Vedic astrologer",
    "Vedic astrology consultation",
    "Online astrologer consultation",
    "Vedic numerology",
    "Prasanna astrology",
    "Marriage astrology consultation",
    "Career astrology consultation",
    "Business astrology consultation",
    "Gemstone astrology consultation",
    "Siddhar Bogar lineage",
    "Traditional spiritual remedies",
    "josiyar.in",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: "josiyar.in® – The Guru of Kaliyuga",
    title: "josiyar.in® – The Guru of Kaliyuga | VIP & International Vedic Scientific Astrologer",
    description:
      "Traditional Indian Vedic astrology consultancy offering spiritual insights, numerology, Prasanna astrology, gemology, and personalised consultations worldwide.",
    images: [
      {
        url: "/images/editorial/hero-armillary.jpg",
        width: 1408,
        height: 768,
        alt: "josiyar.in® – The Guru of Kaliyuga Vedic Astrology Consultancy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "josiyar.in® – The Guru of Kaliyuga",
    description:
      "India's VIP & International Vedic Scientific Astrologer. Book a private Vedic astrology, numerology, Prasanna, or gemology consultation.",
    images: ["/images/editorial/hero-armillary.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "josiyar.in® – The Guru of Kaliyuga",
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.logoPath}`,
    description:
      "VIP and international Vedic astrology consultancy offering traditional Vedic astrology, numerology, Prasanna astrology, gemology, and personalised spiritual remedies.",
    telephone: "+91-93630-65266",
    areaServed: ["India", "Worldwide"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Consultation Booking",
      telephone: "+91-93630-65266",
      url: `${SITE_CONFIG.siteUrl}/book`,
      availableLanguage: ["English", "Tamil"],
    },
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAF8F1] text-[#0F241E]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[#092F26] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#E7CB78]"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
