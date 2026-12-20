import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  image?: string;
  imageAlt?: string;
  primaryCta?: { label: string; href: string };
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  image,
  imageAlt,
  primaryCta,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#092F26] text-[#FAF8F1] border-b border-[#D5AD3F]/30">
      {/* Subtle architectural concentric ring accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border border-[#D5AD3F]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full border border-[#D5AD3F]/10"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-20 lg:py-24">
        <div
          className={
            image
              ? "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
              : "max-w-3xl"
          }
        >
          <div className={image ? "lg:col-span-7" : ""}>
            <Breadcrumbs items={breadcrumbs} tone="dark" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E7CB78]">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold leading-[1.12] tracking-tight text-white">
              {title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#FAF8F1]/80 leading-relaxed max-w-2xl">
              {description}
            </p>
            {primaryCta && (
              <div className="mt-8">
                <Link
                  href={primaryCta.href}
                  className="inline-flex items-center justify-center rounded-sm bg-[#D5AD3F] hover:bg-[#E7CB78] text-[#092F26] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors"
                >
                  {primaryCta.label}
                </Link>
              </div>
            )}
          </div>

          {image && (
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[#D5AD3F]/40 shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
                <Image
                  src={image}
                  alt={imageAlt || title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#092F26]/50 via-transparent to-transparent" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
