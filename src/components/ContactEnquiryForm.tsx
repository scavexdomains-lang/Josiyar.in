"use client";

import { useState } from "react";
import { CheckCircle2, Copy } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/constants";
import { WhatsAppIcon } from "./WhatsAppFloat";

export function ContactEnquiryForm() {
  const [enquiryType, setEnquiryType] = useState<
    "General Consultation Enquiry" | "Business / VIP Enquiry" | "International Enquiry"
  >("General Consultation Enquiry");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCity, setCountryCity] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const formatted = [
    `CONTACT ENQUIRY – ${enquiryType.toUpperCase()} – JOSIYAR.IN®`,
    "",
    `Name: ${name.trim()}`,
    `WhatsApp / Contact: ${phone.trim()}`,
    `Location: ${countryCity.trim()}`,
    "",
    "Message:",
    message.trim(),
    "",
    "Source: josiyar.in® Contact Page",
  ].join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Please enter your name.");
    if (!phone.trim()) return setError("Please enter your WhatsApp or contact number.");
    if (!countryCity.trim()) return setError("Please enter your city and country.");
    if (!message.trim()) return setError("Please enter your enquiry message.");
    if (!consent) {
      return setError("Please confirm consent to send this enquiry via WhatsApp.");
    }
    setError(null);
    const url = buildWhatsAppUrl(formatted);
    setWhatsappHref(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {error && (
        <div
          role="alert"
          className="rounded-sm border border-[#b91c1c]/30 bg-[#fef2f2] px-4 py-3 text-sm text-[#991b1b]"
        >
          {error}
        </div>
      )}

      <div>
        <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-2">
          Enquiry Type
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {(
            [
              "General Consultation Enquiry",
              "Business / VIP Enquiry",
              "International Enquiry",
            ] as const
          ).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setEnquiryType(type)}
              className={`rounded-sm border px-3 py-2.5 text-xs font-medium text-left transition-colors ${
                enquiryType === type
                  ? "border-[#006B4B] bg-[#006B4B] text-white"
                  : "border-[#092F26]/20 bg-[#FAF8F1] text-[#092F26] hover:border-[#D5AD3F]"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="ct-name"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
          >
            Full Name <span className="text-[#b91c1c]">*</span>
          </label>
          <input
            id="ct-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E]"
          />
        </div>
        <div>
          <label
            htmlFor="ct-phone"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
          >
            WhatsApp / Phone <span className="text-[#b91c1c]">*</span>
          </label>
          <input
            id="ct-phone"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="ct-loc"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
        >
          City &amp; Country <span className="text-[#b91c1c]">*</span>
        </label>
        <input
          id="ct-loc"
          type="text"
          required
          value={countryCity}
          onChange={(e) => setCountryCity(e.target.value)}
          placeholder="e.g. Chennai, India or Dubai, UAE"
          className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E]"
        />
      </div>

      <div>
        <label
          htmlFor="ct-msg"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
        >
          Enquiry Details <span className="text-[#b91c1c]">*</span>
        </label>
        <textarea
          id="ct-msg"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your consultation, business, or international coordination enquiry."
          className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 text-[#0F241E]"
        />
      </div>

      <label className="flex items-start gap-3 text-xs sm:text-sm text-[#465A53] cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 accent-[#006B4B] shrink-0"
        />
        <span>
          I consent to format and send this enquiry via WhatsApp to{" "}
          {SITE_CONFIG.whatsappNumberDisplay}.
        </span>
      </label>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#006B4B] hover:bg-[#092F26] text-white border border-[#D5AD3F] px-7 py-3.5 min-h-[48px] text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
      >
        <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
        <span>Send Enquiry on WhatsApp</span>
      </button>

      {whatsappHref && (
        <div className="rounded-sm border border-[#079E69]/40 bg-[#079E69]/10 p-4 space-y-2.5">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#006B4B]">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Enquiry prepared for WhatsApp ({SITE_CONFIG.whatsappNumberDisplay}).</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#006B4B] text-white px-3.5 py-2 text-xs font-semibold"
            >
              Open WhatsApp
            </a>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(formatted);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#092F26]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#092F26]"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copied ? "Copied" : "Copy Message"}</span>
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
