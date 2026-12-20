"use client";

import { buildWhatsAppUrl } from "@/lib/constants";

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.002 3.2c-7.056 0-12.8 5.744-12.8 12.8 0 2.255.589 4.458 1.707 6.4L3.2 28.8l6.584-1.674a12.74 12.74 0 0 0 6.218 1.613h.005c7.055 0 12.793-5.744 12.793-12.8 0-3.421-1.331-6.637-3.748-9.055A12.715 12.715 0 0 0 16.002 3.2Zm0 23.38h-.004a10.56 10.56 0 0 1-5.388-1.473l-.386-.229-3.908.994 1.043-3.809-.252-.4a10.54 10.54 0 0 1-1.622-5.63c0-5.834 4.748-10.582 10.586-10.582 2.826 0 5.482 1.102 7.479 3.1a10.517 10.517 0 0 1 3.098 7.484c0 5.834-4.748 10.581-10.646 10.545Zm5.804-7.926c-.318-.16-1.883-.929-2.175-1.035-.291-.106-.504-.16-.716.16-.212.318-.822 1.035-1.007 1.247-.186.212-.371.239-.69.08-.318-.16-1.344-.495-2.56-1.58-.946-.844-1.584-1.886-1.77-2.205-.186-.318-.02-.49.14-.649.143-.143.318-.371.478-.557.159-.186.212-.318.318-.53.106-.212.053-.398-.026-.557-.08-.16-.716-1.725-.982-2.362-.258-.621-.52-.537-.716-.547l-.61-.011c-.212 0-.557.08-.849.398-.292.318-1.114 1.088-1.114 2.654s1.14 3.078 1.3 3.29c.159.212 2.244 3.428 5.437 4.807.76.328 1.353.524 1.815.67.762.242 1.456.208 2.004.126.612-.091 1.883-.77 2.148-1.513.265-.743.265-1.38.186-1.513-.08-.133-.292-.212-.61-.371Z" />
    </svg>
  );
}

export function WhatsAppFloat() {
  const href = buildWhatsAppUrl();

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book a Consultation on WhatsApp (+91 93630 65266)"
        className="group inline-flex items-center gap-2.5 rounded-full bg-[#006B4B] hover:bg-[#079E69] text-white pl-3.5 pr-4 py-3 shadow-[0_12px_32px_rgba(9,47,38,0.28)] border border-[#D5AD3F]/60 transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#D5AD3F]"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-[#092F26] transition-transform duration-300 group-hover:scale-105">
          <WhatsAppIcon className="h-5 w-5" />
        </span>
        <span className="text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap">
          Book a Consultation
        </span>
      </a>
    </div>
  );
}
