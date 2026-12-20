"use client";

import { Check, Copy, Share2 } from "lucide-react";
import { useState } from "react";
import { SITE_CONFIG } from "@/lib/constants";

export function ArticleShareButtons({
  title,
  slug,
}: {
  title: string;
  slug: string;
}) {
  const [copied, setCopied] = useState(false);
  const articleUrl = `${SITE_CONFIG.siteUrl}/knowledge-centre/${slug}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const whatsappShare = `https://wa.me/?text=${encodeURIComponent(
    `${title} — ${articleUrl}`
  )}`;
  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    articleUrl
  )}`;

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#465A53] mr-1">
        <Share2 className="h-3.5 w-3.5 text-[#D5AD3F]" aria-hidden="true" />
        <span>Share</span>
      </span>
      <a
        href={whatsappShare}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-sm border border-[#092F26]/20 bg-white hover:border-[#006B4B] px-3 py-1.5 text-xs font-medium text-[#092F26] transition-colors"
      >
        WhatsApp
      </a>
      <a
        href={linkedinShare}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-sm border border-[#092F26]/20 bg-white hover:border-[#006B4B] px-3 py-1.5 text-xs font-medium text-[#092F26] transition-colors"
      >
        LinkedIn
      </a>
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex items-center gap-1.5 rounded-sm border border-[#092F26]/20 bg-white hover:border-[#006B4B] px-3 py-1.5 text-xs font-medium text-[#092F26] transition-colors"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#079E69]" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}
