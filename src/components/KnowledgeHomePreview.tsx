"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { useState } from "react";
import { KNOWLEDGE_ARTICLES, KNOWLEDGE_CATEGORIES } from "@/data/knowledge";

export function KnowledgeHomePreview() {
  const [selectedCat, setSelectedCat] = useState<string>("All");

  const featured = KNOWLEDGE_ARTICLES.find((a) => a.featured) ?? KNOWLEDGE_ARTICLES[0];
  const filtered =
    selectedCat === "All"
      ? KNOWLEDGE_ARTICLES.filter((a) => a.slug !== featured.slug).slice(0, 4)
      : KNOWLEDGE_ARTICLES.filter((a) => a.category === selectedCat).slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Category Pills */}
      <div
        role="tablist"
        aria-label="Filter Knowledge Centre articles by category"
        className="flex flex-wrap gap-2"
      >
        {KNOWLEDGE_CATEGORIES.map((cat) => {
          const active = selectedCat === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCat(cat)}
              className={`rounded-full px-3.5 py-2 text-xs font-medium transition-colors min-h-[38px] ${
                active
                  ? "bg-[#092F26] text-[#E7CB78] border border-[#D5AD3F]"
                  : "bg-[#FFFFFF] text-[#465A53] border border-[#092F26]/15 hover:border-[#D5AD3F] hover:text-[#092F26]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Featured + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Featured Article */}
        <article className="lg:col-span-5 flex flex-col justify-between rounded-sm bg-[#FFFFFF] border border-[#D5AD3F]/35 overflow-hidden shadow-sm">
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src={featured.image}
              alt={featured.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
            <span className="absolute top-4 left-4 rounded-sm bg-[#092F26]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E7CB78] border border-[#D5AD3F]/40">
              Featured Essay
            </span>
          </div>
          <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 text-xs text-[#465A53]">
                <span className="font-semibold uppercase tracking-[0.12em] text-[#006B4B]">
                  {featured.category}
                </span>
                <span aria-hidden="true">•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {featured.readingTime}
                </span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#092F26] leading-snug">
                <Link
                  href={`/knowledge-centre/${featured.slug}`}
                  className="hover:text-[#006B4B] transition-colors"
                >
                  {featured.title}
                </Link>
              </h3>
              <p className="mt-3 text-sm text-[#465A53] leading-relaxed">
                {featured.excerpt}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#092F26]/10 flex items-center justify-between">
              <span className="text-xs text-[#465A53]">{featured.publishedDate}</span>
              <Link
                href={`/knowledge-centre/${featured.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#006B4B] hover:text-[#092F26]"
              >
                <span>Read Essay</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>

        {/* Secondary Articles */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col justify-between rounded-sm bg-[#FFFFFF] border border-[#092F26]/12 hover:border-[#D5AD3F]/60 p-5 sm:p-6 transition-all shadow-[0_6px_24px_rgba(9,47,38,0.04)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#465A53]">
                  <span className="font-semibold uppercase tracking-[0.12em] text-[#006B4B]">
                    {article.category}
                  </span>
                  <span>{article.readingTime}</span>
                </div>
                <h3 className="mt-2.5 font-serif text-xl font-semibold text-[#092F26] leading-snug group-hover:text-[#006B4B] transition-colors">
                  <Link href={`/knowledge-centre/${article.slug}`}>{article.title}</Link>
                </h3>
                <p className="mt-2.5 text-sm text-[#465A53] leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#092F26]/10 flex items-center justify-between text-xs">
                <span className="text-[#465A53]">{article.publishedDate}</span>
                <Link
                  href={`/knowledge-centre/${article.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#006B4B] group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Read</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
