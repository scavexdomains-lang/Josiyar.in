import { ChevronDown } from "lucide-react";
import type { FAQItem } from "@/data/faq";

interface FaqAccordionProps {
  items: FAQItem[];
  headingId?: string;
  variant?: "light" | "dark";
}

export function FaqAccordion({ items, headingId, variant = "light" }: FaqAccordionProps) {
  const isDark = variant === "dark";

  return (
    <div
      className="divide-y divide-[#D5AD3F]/25 border-t border-b border-[#D5AD3F]/25"
      aria-labelledby={headingId}
    >
      {items.map((item, idx) => (
        <details key={idx} className="faq-item group py-1">
          <summary
            className={`flex items-center justify-between gap-4 py-4 sm:py-5 text-left font-serif text-lg sm:text-xl font-medium transition-colors select-none ${
              isDark
                ? "text-[#FAF8F1] hover:text-[#E7CB78]"
                : "text-[#092F26] hover:text-[#006B4B]"
            }`}
          >
            <span className="flex items-baseline gap-3">
              <span className="font-sans text-xs font-medium tracking-[0.18em] text-[#D5AD3F] shrink-0">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{item.question}</span>
            </span>
            <ChevronDown
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-[#D5AD3F] transition-transform duration-300 group-open:rotate-180"
            />
          </summary>
          <div
            className={`pb-5 pl-8 sm:pl-9 pr-4 text-sm sm:text-base leading-relaxed ${
              isDark ? "text-[#FAF8F1]/80" : "text-[#465A53]"
            }`}
          >
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
