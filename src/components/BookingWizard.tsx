"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/constants";
import { WhatsAppIcon } from "./WhatsAppFloat";

const CONSULTATION_CATEGORIES = [
  "Vedic Numerology",
  "Prasanna Astrology",
  "Gemology",
  "Psychology",
  "Face Reading Prasannam",
  "Marriage Consultation",
  "Career & Business",
  "Love & Relationships",
  "Wealth & Property",
  "Health Astrology",
  "Other Enquiry",
] as const;

const CONSULTATION_METHODS = [
  "Online Consultation",
  "Phone Consultation",
  "WhatsApp Consultation",
  "In-Person Consultation (subject to availability)",
] as const;

const TIME_SLOTS = [
  "Morning (09:00 AM – 12:00 PM IST)",
  "Afternoon (12:00 PM – 03:30 PM IST)",
  "Evening (04:00 PM – 07:30 PM IST)",
  "Late Evening / International Time Zone (Coordinate on WhatsApp)",
] as const;

const STEPS = [
  { id: 1, title: "Personal Information" },
  { id: 2, title: "Select Consultation" },
  { id: 3, title: "Appointment Preferences" },
  { id: 4, title: "Birth Details & Questions" },
  { id: 5, title: "Review & Submit" },
] as const;

export interface BookingFormData {
  fullName: string;
  whatsappNumber: string;
  email: string;
  country: string;
  city: string;
  category: string;
  preferredDate: string;
  preferredTime: string;
  method: string;
  dateOfBirth: string;
  timeOfBirth: string;
  placeOfBirth: string;
  gender: string;
  question: string;
  additionalInfo: string;
  whatsappConsent: boolean;
}

interface BookingWizardProps {
  defaultCategory?: string;
  sourceLabel?: string;
}

const emptySubscribe = () => () => {};

export function BookingWizard({
  defaultCategory = "",
  sourceLabel = "josiyar.in®",
}: BookingWizardProps) {
  const [step, setStep] = useState(1);
  const minDate = useSyncExternalStore(
    emptySubscribe,
    () => new Date().toISOString().split("T")[0],
    () => "2026-01-01"
  );
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [stepError, setStepError] = useState<string | null>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);

  const [form, setForm] = useState<BookingFormData>({
    fullName: "",
    whatsappNumber: "",
    email: "",
    country: "",
    city: "",
    category: defaultCategory || "",
    preferredDate: "",
    preferredTime: "",
    method: "Online Consultation",
    dateOfBirth: "",
    timeOfBirth: "",
    placeOfBirth: "",
    gender: "",
    question: "",
    additionalInfo: "",
    whatsappConsent: false,
  });

  const updateField = <K extends keyof BookingFormData>(
    key: K,
    value: BookingFormData[K]
  ) => {
    setStepError(null);
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const formattedMessage = useMemo(() => {
    return [
      "NEW CONSULTATION BOOKING – JOSIYAR.IN®",
      "",
      "Personal Details:",
      `Name: ${form.fullName.trim()}`,
      `WhatsApp: ${form.whatsappNumber.trim()}`,
      `Email: ${form.email.trim() || "Not provided"}`,
      "",
      "Location:",
      `Country: ${form.country.trim()}`,
      `City: ${form.city.trim()}`,
      "",
      "Consultation:",
      `Service: ${form.category}`,
      `Method: ${form.method}`,
      `Preferred Date: ${form.preferredDate}`,
      `Preferred Time: ${form.preferredTime}`,
      "",
      "Birth Details:",
      `Date of Birth: ${form.dateOfBirth}`,
      `Time of Birth: ${form.timeOfBirth.trim() || "Not provided / Unknown"}`,
      `Place of Birth: ${form.placeOfBirth.trim()}`,
      ...(form.gender ? [`Gender: ${form.gender}`] : []),
      "",
      "Consultation Question:",
      form.question.trim(),
      "",
      "Additional Information:",
      form.additionalInfo.trim() || "None",
      "",
      `Source: ${sourceLabel}`,
      "",
      "Please review this appointment request and confirm availability.",
    ].join("\n");
  }, [form, sourceLabel]);

  const validateStep = (targetStep: number): string | null => {
    if (targetStep === 1) {
      if (!form.fullName.trim()) return "Please enter your full name.";
      if (!form.whatsappNumber.trim() || form.whatsappNumber.trim().length < 7) {
        return "Please enter a valid WhatsApp number with country code.";
      }
      if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        return "Please enter a valid email address or leave it blank.";
      }
      if (!form.country.trim()) return "Please enter your country.";
      if (!form.city.trim()) return "Please enter your city.";
    }
    if (targetStep === 2) {
      if (!form.category) return "Please select a consultation category.";
      if (!form.method) return "Please choose a consultation method.";
    }
    if (targetStep === 3) {
      if (!form.preferredDate) return "Please choose a preferred appointment date.";
      if (!form.preferredTime) return "Please choose a preferred time window.";
    }
    if (targetStep === 4) {
      if (!form.dateOfBirth) return "Please provide your date of birth.";
      if (!form.placeOfBirth.trim()) return "Please enter your place of birth.";
      if (!form.question.trim()) {
        return "Please briefly describe your specific question or concern.";
      }
    }
    if (targetStep === 5) {
      if (!form.whatsappConsent) {
        return "Please confirm your consent to share these booking details through WhatsApp.";
      }
    }
    return null;
  };

  const handleNext = () => {
    const err = validateStep(step);
    if (err) {
      setStepError(err);
      return;
    }
    setStepError(null);
    setStep((s) => Math.min(5, s + 1));
    setTimeout(() => stepHeadingRef.current?.focus(), 40);
  };

  const handlePrev = () => {
    setStepError(null);
    setStep((s) => Math.max(1, s - 1));
    setTimeout(() => stepHeadingRef.current?.focus(), 40);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    for (let i = 1; i <= 5; i += 1) {
      const err = validateStep(i);
      if (err) {
        setStep(i);
        setStepError(err);
        return;
      }
    }
    const url = buildWhatsAppUrl(formattedMessage);
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-md bg-[#FFFFFF] border border-[#D5AD3F]/40 shadow-[0_24px_60px_rgba(9,47,38,0.08)] overflow-hidden">
      {/* Progress Tracker */}
      <nav
        aria-label="Booking Progress"
        className="bg-[#092F26] px-4 sm:px-8 py-5 border-b border-[#D5AD3F]/35"
      >
        <ol className="grid grid-cols-5 gap-2 sm:gap-4">
          {STEPS.map((s) => {
            const isCurrent = s.id === step;
            const isDone = s.id < step;
            return (
              <li
                key={s.id}
                aria-current={isCurrent ? "step" : undefined}
                className="flex flex-col items-start gap-1.5"
              >
                <div className="flex items-center gap-2 w-full">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                      isCurrent
                        ? "bg-[#D5AD3F] text-[#092F26]"
                        : isDone
                        ? "bg-[#079E69] text-white"
                        : "bg-[#FAF8F1]/10 text-[#FAF8F1]/60 border border-[#FAF8F1]/20"
                    }`}
                  >
                    {isDone ? "✓" : s.id}
                  </span>
                  <div
                    className={`h-px flex-1 hidden sm:block ${
                      isDone ? "bg-[#079E69]" : "bg-[#FAF8F1]/20"
                    }`}
                  />
                </div>
                <span
                  className={`text-[11px] leading-tight hidden md:block ${
                    isCurrent
                      ? "text-[#E7CB78] font-semibold"
                      : isDone
                      ? "text-[#FAF8F1]/85"
                      : "text-[#FAF8F1]/50"
                  }`}
                >
                  {s.title}
                </span>
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-xs text-[#E7CB78] md:hidden font-medium tracking-wide">
          Step {step} of 5 — {STEPS[step - 1].title}
        </p>
      </nav>

      {/* Form Body */}
      <form onSubmit={handleConfirmBooking} noValidate className="p-5 sm:p-8 lg:p-10">
        {stepError && (
          <div
            role="alert"
            className="mb-6 rounded-sm border border-[#b91c1c]/30 bg-[#fef2f2] px-4 py-3 text-sm text-[#991b1b]"
          >
            {stepError}
          </div>
        )}

        {/* STEP 1: Personal Information */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2
                ref={stepHeadingRef}
                tabIndex={-1}
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#092F26] focus:outline-none"
              >
                Step 01 — Personal Information
              </h2>
              <p className="mt-1.5 text-sm text-[#465A53]">
                Enter your contact and location details so appointment coordination can
                account for your time zone.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label
                  htmlFor="bk-fullName"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
                >
                  Full Name <span className="text-[#b91c1c]">*</span>
                </label>
                <input
                  id="bk-fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  placeholder="Enter your full name"
                  className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E] focus:border-[#006B4B] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="bk-whatsapp"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
                >
                  WhatsApp Number <span className="text-[#b91c1c]">*</span>
                </label>
                <input
                  id="bk-whatsapp"
                  name="whatsappNumber"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  value={form.whatsappNumber}
                  onChange={(e) => updateField("whatsappNumber", e.target.value)}
                  placeholder="e.g. +91 98765 43210"
                  className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E] focus:border-[#006B4B] focus:bg-white"
                />
                <p className="mt-1 text-xs text-[#465A53]">
                  Include country code for international enquiries.
                </p>
              </div>

              <div>
                <label
                  htmlFor="bk-email"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
                >
                  Email Address <span className="font-normal text-[#465A53]">(Optional)</span>
                </label>
                <input
                  id="bk-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="you@example.com"
                  className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E] focus:border-[#006B4B] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="bk-country"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
                >
                  Country <span className="text-[#b91c1c]">*</span>
                </label>
                <input
                  id="bk-country"
                  name="country"
                  type="text"
                  autoComplete="country-name"
                  required
                  value={form.country}
                  onChange={(e) => updateField("country", e.target.value)}
                  placeholder="e.g. India, United Kingdom, UAE"
                  className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E] focus:border-[#006B4B] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="bk-city"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
                >
                  City <span className="text-[#b91c1c]">*</span>
                </label>
                <input
                  id="bk-city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  required
                  value={form.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  placeholder="e.g. Chennai, London, Singapore"
                  className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E] focus:border-[#006B4B] focus:bg-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Select Consultation */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2
                ref={stepHeadingRef}
                tabIndex={-1}
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#092F26] focus:outline-none"
              >
                Step 02 — Select Consultation
              </h2>
              <p className="mt-1.5 text-sm text-[#465A53]">
                Choose your consultation area and preferred mode of communication.
              </p>
            </div>

            <div>
              <label
                htmlFor="bk-category"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
              >
                Consultation Category <span className="text-[#b91c1c]">*</span>
              </label>
              <select
                id="bk-category"
                name="category"
                required
                value={form.category}
                onChange={(e) => updateField("category", e.target.value)}
                className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E] focus:border-[#006B4B] focus:bg-white"
              >
                <option value="">— Select a consultation category —</option>
                {CONSULTATION_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <fieldset>
              <legend className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-3">
                Preferred Consultation Method <span className="text-[#b91c1c]">*</span>
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CONSULTATION_METHODS.map((method) => {
                  const selected = form.method === method;
                  return (
                    <label
                      key={method}
                      className={`flex items-start gap-3 rounded-sm border p-4 cursor-pointer min-h-[56px] transition-colors ${
                        selected
                          ? "border-[#006B4B] bg-[#006B4B]/5 ring-1 ring-[#006B4B]"
                          : "border-[#092F26]/20 hover:border-[#D5AD3F]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="method"
                        value={method}
                        checked={selected}
                        onChange={(e) => updateField("method", e.target.value)}
                        className="mt-0.5 h-4 w-4 accent-[#006B4B]"
                      />
                      <span className="text-sm font-medium text-[#092F26]">{method}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>
        )}

        {/* STEP 3: Choose Appointment Preferences */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2
                ref={stepHeadingRef}
                tabIndex={-1}
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#092F26] focus:outline-none"
              >
                Step 03 — Appointment Preferences
              </h2>
              <p className="mt-1.5 text-sm text-[#465A53]">
                Select your preferred date and time window. Confirmation remains subject to
                schedule availability.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="bk-date"
                  className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#D5AD3F]" aria-hidden="true" />
                  <span>
                    Preferred Date <span className="text-[#b91c1c]">*</span>
                  </span>
                </label>
                <input
                  id="bk-date"
                  name="preferredDate"
                  type="date"
                  min={minDate}
                  required
                  value={form.preferredDate}
                  onChange={(e) => updateField("preferredDate", e.target.value)}
                  className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E] focus:border-[#006B4B] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="bk-time"
                  className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
                >
                  <Clock className="h-3.5 w-3.5 text-[#D5AD3F]" aria-hidden="true" />
                  <span>
                    Preferred Time <span className="text-[#b91c1c]">*</span>
                  </span>
                </label>
                <select
                  id="bk-time"
                  name="preferredTime"
                  required
                  value={form.preferredTime}
                  onChange={(e) => updateField("preferredTime", e.target.value)}
                  className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E] focus:border-[#006B4B] focus:bg-white"
                >
                  <option value="">— Select preferred time window —</option>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded-sm bg-[#FAF8F1] border border-[#D5AD3F]/30 p-4 text-xs sm:text-sm text-[#465A53]">
              International clients outside India Standard Time (IST) may select the
              international time zone option and note their preferred local hours in Step 04.
            </div>
          </div>
        )}

        {/* STEP 4: Birth Details and Questions */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2
                ref={stepHeadingRef}
                tabIndex={-1}
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#092F26] focus:outline-none"
              >
                Step 04 — Birth Details &amp; Questions
              </h2>
              <p className="mt-1.5 text-sm text-[#465A53]">
                Accurate birth details support horoscope interpretation. If your exact birth
                time is unknown, leave Time of Birth blank—Prasanna or numerology context can
                still be discussed.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="bk-dob"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
                >
                  Date of Birth <span className="text-[#b91c1c]">*</span>
                </label>
                <input
                  id="bk-dob"
                  name="dateOfBirth"
                  type="date"
                  autoComplete="bday"
                  required
                  value={form.dateOfBirth}
                  onChange={(e) => updateField("dateOfBirth", e.target.value)}
                  className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E] focus:border-[#006B4B] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="bk-tob"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
                >
                  Time of Birth{" "}
                  <span className="font-normal text-[#465A53]">(Optional)</span>
                </label>
                <input
                  id="bk-tob"
                  name="timeOfBirth"
                  type="time"
                  value={form.timeOfBirth}
                  onChange={(e) => updateField("timeOfBirth", e.target.value)}
                  className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E] focus:border-[#006B4B] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="bk-pob"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
                >
                  Place of Birth <span className="text-[#b91c1c]">*</span>
                </label>
                <input
                  id="bk-pob"
                  name="placeOfBirth"
                  type="text"
                  required
                  value={form.placeOfBirth}
                  onChange={(e) => updateField("placeOfBirth", e.target.value)}
                  placeholder="City, State / Country"
                  className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E] focus:border-[#006B4B] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="bk-gender"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
                >
                  Gender <span className="font-normal text-[#465A53]">(Optional)</span>
                </label>
                <select
                  id="bk-gender"
                  name="gender"
                  value={form.gender}
                  onChange={(e) => updateField("gender", e.target.value)}
                  className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E] focus:border-[#006B4B] focus:bg-white"
                >
                  <option value="">Prefer not to say / Optional</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="bk-question"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
                >
                  Specific Question or Concern <span className="text-[#b91c1c]">*</span>
                </label>
                <textarea
                  id="bk-question"
                  name="question"
                  rows={4}
                  required
                  value={form.question}
                  onChange={(e) => updateField("question", e.target.value)}
                  placeholder="Briefly share the focus of your consultation (e.g., marriage compatibility, business decision, career transition, or a specific question)."
                  className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 text-[#0F241E] focus:border-[#006B4B] focus:bg-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="bk-additional"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5"
                >
                  Additional Information{" "}
                  <span className="font-normal text-[#465A53]">(Optional)</span>
                </label>
                <textarea
                  id="bk-additional"
                  name="additionalInfo"
                  rows={2}
                  value={form.additionalInfo}
                  onChange={(e) => updateField("additionalInfo", e.target.value)}
                  placeholder="Optional partner birth details for matching, preferred local time zone, or context."
                  className="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 text-[#0F241E] focus:border-[#006B4B] focus:bg-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: Review and Submit */}
        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2
                ref={stepHeadingRef}
                tabIndex={-1}
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#092F26] focus:outline-none"
              >
                Step 05 — Review &amp; Submit via WhatsApp
              </h2>
              <p className="mt-1.5 text-sm text-[#465A53]">
                Review your consultation summary carefully before opening WhatsApp to send
                your request to {SITE_CONFIG.whatsappNumberDisplay}.
              </p>
            </div>

            <div className="rounded-sm bg-[#FAF8F1] border border-[#D5AD3F]/40 p-5 sm:p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#465A53] block">
                    Personal Details
                  </span>
                  <p className="font-medium text-[#092F26] mt-0.5">{form.fullName}</p>
                  <p className="text-[#465A53]">{form.whatsappNumber}</p>
                  {form.email && <p className="text-[#465A53]">{form.email}</p>}
                  <p className="text-[#465A53]">
                    {form.city}, {form.country}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#465A53] block">
                    Consultation Request
                  </span>
                  <p className="font-medium text-[#006B4B] mt-0.5">{form.category}</p>
                  <p className="text-[#092F26]">{form.method}</p>
                  <p className="text-[#465A53]">
                    {form.preferredDate} • {form.preferredTime}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#465A53] block">
                    Birth Information
                  </span>
                  <p className="text-[#092F26] mt-0.5">DOB: {form.dateOfBirth}</p>
                  <p className="text-[#465A53]">
                    Time: {form.timeOfBirth || "Not provided"}
                  </p>
                  <p className="text-[#465A53]">Place: {form.placeOfBirth}</p>
                  {form.gender && <p className="text-[#465A53]">Gender: {form.gender}</p>}
                </div>

                <div>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#465A53] block">
                    Consultation Question
                  </span>
                  <p className="text-[#092F26] mt-0.5 whitespace-pre-line">
                    {form.question}
                  </p>
                  {form.additionalInfo && (
                    <p className="text-xs text-[#465A53] mt-2">
                      Note: {form.additionalInfo}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Consent & Availability Notice */}
            <div className="space-y-4">
              <label className="flex items-start gap-3 rounded-sm border border-[#092F26]/20 bg-white p-4 cursor-pointer">
                <input
                  type="checkbox"
                  name="whatsappConsent"
                  checked={form.whatsappConsent}
                  onChange={(e) => updateField("whatsappConsent", e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#006B4B] shrink-0"
                />
                <span className="text-xs sm:text-sm text-[#0F241E] leading-relaxed">
                  I consent to share the submitted consultation and birth details directly
                  through WhatsApp with <strong>josiyar.in®</strong> ({SITE_CONFIG.whatsappNumberDisplay}).
                  I understand that my data is formatted locally in my browser, is not
                  stored publicly, and that clicking &ldquo;Confirm Booking&rdquo; opens WhatsApp
                  where I must send the message.
                </span>
              </label>

              <div className="flex items-start gap-3 rounded-sm bg-[#092F26]/5 border border-[#092F26]/15 px-4 py-3 text-xs sm:text-sm text-[#092F26]">
                <ShieldCheck
                  className="h-5 w-5 text-[#006B4B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p>
                  <strong>Important Confirmation Notice:</strong> Opening WhatsApp does not
                  automatically confirm your appointment. Please press send inside WhatsApp;
                  our coordination desk will review your request and confirm your
                  consultation slot separately, subject to availability.
                </p>
              </div>
            </div>

            {submittedUrl && (
              <div className="rounded-sm border border-[#079E69]/40 bg-[#079E69]/10 p-5 space-y-3">
                <div className="flex items-center gap-2 text-[#006B4B] font-semibold text-sm">
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>
                    WhatsApp Booking Message Prepared — Complete Sending in WhatsApp
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#0F241E]">
                  If WhatsApp did not open automatically, use the direct button below or
                  copy the formatted message to send to {SITE_CONFIG.whatsappNumberDisplay}.
                  Your appointment is confirmed only once acknowledged by our team.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#006B4B] hover:bg-[#092F26] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    <span>Open WhatsApp Now</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-2 rounded-sm border border-[#092F26]/25 bg-white hover:bg-[#FAF8F1] text-[#092F26] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copied ? "Copied!" : "Copy Booking Message"}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step Navigation Buttons */}
        <div className="mt-8 pt-6 border-t border-[#092F26]/10 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#092F26]/25 bg-white hover:bg-[#FAF8F1] text-[#092F26] px-5 py-3 min-h-[48px] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous Step</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs text-[#465A53]">
              <Sparkles className="h-4 w-4 text-[#D5AD3F]" aria-hidden="true" />
              <span>Confidential WhatsApp Coordination</span>
            </div>
          )}

          {step < 5 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#006B4B] hover:bg-[#092F26] text-white px-6 py-3 min-h-[48px] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <span>Continue to Step {String(step + 1).padStart(2, "0")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#006B4B] hover:bg-[#092F26] text-white border border-[#D5AD3F] px-7 py-3.5 min-h-[50px] text-xs font-semibold uppercase tracking-[0.16em] shadow-md transition-all"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>Confirm Booking</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
