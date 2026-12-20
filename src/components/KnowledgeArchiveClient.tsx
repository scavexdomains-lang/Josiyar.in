"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { KNOWLEDGE_ARTICLES, KNOWLEDGE_CATEGORIES } from "@/data/knowledge";

export function KnowledgeArchiveClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const featured = KNOWLEDGE_ARTICLES.find((a) => a.featured) ?? KNOWLEDGE_ARTICLES[0];

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KNOWLEDGE_ARTICLES.filter((article) => {
      const catMatch =
        selectedCategory === "All" || article.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.sections.some(
          (s) =>
            s.heading.toLowerCase().includes(q) ||
            s.paragraphs.some((p) => p.toLowerCase().includes(q))
        )
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-12">
      {/* Search and Filter Controls */}
      <div className="rounded-sm bg-white border border-[#D5AD3F]/35 p-5 sm:p-7 shadow-sm space-y-5">
        <search>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center"
          >
            <label htmlFor="kc-search" className="sr-only">
              Search Knowledge Centre articles
            </label>
            <div className="relative flex-1">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#465A53]"
              />
              <input
                id="kc-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search essays by topic (e.g., Venus, Rahu, Siddhar Bogar, Numerology, Prasanna)…"
                className="form-field-input w-full rounded-sm border border-[#092F26]/20 bg-[#FAF8F1]/60 pl-10 pr-10 py-3 min-h-[48px] text-[#0F241E]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#465A53] hover:text-[#092F26]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </form>
        </search>

        <div
          role="tablist"
          aria-label="Article Categories"
          className="flex flex-wrap gap-2"
        >
          {KNOWLEDGE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-2 text-xs font-medium transition-colors min-h-[38px] ${
                  active
                    ? "bg-[#092F26] text-[#E7CB78] border border-[#D5AD3F]"
                    : "bg-[#FAF8F1] text-[#465A53] border border-[#092F26]/12 hover:border-[#D5AD3F] hover:text-[#092F26]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Essay (shown when viewing All without search query) */}
      {selectedCategory === "All" && !query.trim() && (
        <article className="rounded-sm bg-white border border-[#D5AD3F]/45 overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto min-h-[260px]">
            <Image
              src={featured.image}
              alt={featured.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
            <span className="absolute top-4 left-4 rounded-sm bg-[#092F26] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E7CB78] border border-[#D5AD3F]/40">
              Featured Essay
            </span>
          </div>
          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 text-xs text-[#465A53]">
                <span className="font-semibold uppercase tracking-[0.14em] text-[#006B4B]">
                  {featured.category}
                </span>
                <span aria-hidden="true">•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {featured.readingTime}
                </span>
                <span aria-hidden="true">•</span>
                <span>{featured.publishedDate}</span>
              </div>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#092F26] leading-tight">
                <Link
                  href={`/knowledge-centre/${featured.slug}`}
                  className="hover:text-[#006B4B] transition-colors"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-4 text-base text-[#465A53] leading-relaxed">
                {featured.excerpt}
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-[#092F26]/10">
              <Link
                href={`/knowledge-centre/${featured.slug}`}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#006B4B] hover:text-[#092F26]"
              >
                <span>Read Complete Essay</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Results Count & Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between text-xs text-[#465A53]">
          <span>
            Showing <strong>{filteredArticles.length}</strong>{" "}
            {filteredArticles.length === 1 ? "article" : "articles"}
            {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
          </span>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="rounded-sm bg-white border border-[#092F26]/15 p-12 text-center space-y-3">
            <p className="font-serif text-2xl text-[#092F26]">
              No matching articles found.
            </p>
            <p className="text-sm text-[#465A53]">
              Try clearing your search filter or selecting another Knowledge Centre
              category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="mt-2 inline-flex items-center rounded-sm bg-[#092F26] text-[#FAF8F1] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="group rounded-sm bg-white border border-[#092F26]/12 hover:border-[#D5AD3F] overflow-hidden shadow-sm flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#465A53]">
                      <span className="font-semibold uppercase tracking-[0.12em] text-[#006B4B]">
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {article.readingTime}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-[#092F26] group-hover:text-[#006B4B] leading-snug transition-colors">
                      <Link href={`/knowledge-centre/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm text-[#465A53] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#092F26]/10 flex items-center justify-between text-xs">
                  <span className="text-[#465A53]">{article.publishedDate}</span>
                  <Link
                    href={`/knowledge-centre/${article.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#006B4B]"
                  >
                    <span>Read</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
