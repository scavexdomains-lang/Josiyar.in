import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { ArticleShareButtons } from "@/components/ArticleShareButtons";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";
import {
  KNOWLEDGE_ARTICLES,
  getArticleBySlug,
  type KnowledgeArticle,
} from "@/data/knowledge";
import { SITE_CONFIG } from "@/lib/constants";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return KNOWLEDGE_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/knowledge-centre/${article.slug}` },
    openGraph: {
      type: "article",
      title: `${article.title} | ${SITE_CONFIG.brandName}`,
      description: article.excerpt,
      publishedTime: article.publishedDate,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}

export default async function KnowledgeArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = article.relatedSlugs
    .map((rSlug) => getArticleBySlug(rSlug))
    .filter((a): a is KnowledgeArticle => Boolean(a));

  return (
    <>
      <article className="bg-[#FAF8F1]">
        {/* Editorial Article Header */}
        <header className="bg-[#092F26] text-[#FAF8F1] border-b border-[#D5AD3F]/35 py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-5">
            <Breadcrumbs
              items={[
                { label: "Knowledge Centre", href: "/knowledge-centre" },
                { label: article.category },
              ]}
              tone="dark"
            />
            <span className="inline-block rounded-full border border-[#D5AD3F]/50 bg-[#06211B] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E7CB78]">
              {article.category}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white leading-[1.15]">
              {article.title}
            </h1>
            <p className="text-base sm:text-lg text-[#FAF8F1]/80 leading-relaxed">
              {article.excerpt}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5 text-xs text-[#FAF8F1]/75">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#D5AD3F]" aria-hidden="true" />
                <time dateTime={article.publishedDate}>{article.publishedDate}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#D5AD3F]" aria-hidden="true" />
                <span>{article.readingTime}</span>
              </span>
            </div>
          </div>
        </header>

        {/* Article Body */}
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16 space-y-10">
          <div className="relative aspect-[16/9] overflow-hidden rounded-sm border border-[#D5AD3F]/40 shadow-md">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#092F26]/10">
            <Link
              href="/knowledge-centre"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#006B4B] hover:text-[#092F26]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Knowledge Centre</span>
            </Link>
            <ArticleShareButtons title={article.title} slug={article.slug} />
          </div>

          <div className="space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3.5">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#092F26]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-base text-[#465A53] leading-[1.78]"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="rounded-sm bg-white border border-[#D5AD3F]/40 p-6 text-xs sm:text-sm text-[#465A53] leading-relaxed">
            <strong className="text-[#092F26]">Traditional Perspective Notice:</strong>{" "}
            Essays in the josiyar.in® Knowledge Centre outline traditional Indian
            astrological concepts and the stated spiritual philosophy of the practice.
            They are educational reflections rather than empirical medical, legal, or
            financial guidance.
          </div>

          {/* Related Articles */}
          {related.length > 0 && (
            <section className="pt-8 border-t border-[#092F26]/10 space-y-6">
              <h2 className="font-serif text-3xl font-semibold text-[#092F26]">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/knowledge-centre/${rel.slug}`}
                    className="group rounded-sm bg-white border border-[#092F26]/12 hover:border-[#D5AD3F] p-5 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#006B4B]">
                        {rel.category}
                      </span>
                      <h3 className="mt-2 font-serif text-xl font-semibold text-[#092F26] group-hover:text-[#006B4B] leading-snug">
                        {rel.title}
                      </h3>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#006B4B]">
                      <span>Read Essay</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>

      <FinalCtaBanner />
    </>
  );
}
