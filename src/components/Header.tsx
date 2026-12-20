"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ASTROLOGY_SERVICES } from "@/data/services";
import { NAV_ITEMS, SITE_CONFIG, buildWhatsAppUrl } from "@/lib/constants";
import { WhatsAppIcon } from "./WhatsAppFloat";

export function Header() {
  const pathname = usePathname();
  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dropdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const servicesOpenDesktop = servicesOpenPath === pathname;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
  }, [pathname]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setMobileMenuOpen(false);
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  const openMobileDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setMobileMenuOpen(true);
    }
  };

  const closeMobileDrawer = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setMobileMenuOpen(false);
  };

  const handleMouseEnterServices = () => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setServicesOpenPath(pathname);
  };

  const handleMouseLeaveServices = () => {
    dropdownTimerRef.current = setTimeout(() => {
      setServicesOpenPath(null);
    }, 140);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#D5AD3F]/30 shadow-[0_2px_20px_rgba(9,47,38,0.05)]">
        {/* Top subtle VIP positioning strip on desktop */}
        <div className="hidden lg:block bg-[#092F26] text-[#FAF8F1] border-b border-[#D5AD3F]/30">
          <div className="mx-auto max-w-7xl px-6 py-1.5 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase">
            <span className="text-[#E7CB78]">
              India&apos;s VIP &amp; International Vedic Scientific Astrologer
            </span>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#FAF8F1]/90 hover:text-[#E7CB78] transition-colors"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
              <span>Private Coordination: {SITE_CONFIG.whatsappNumberDisplay}</span>
            </a>
          </div>
        </div>

        {/* Main Header Bar */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-18 sm:h-20 flex items-center justify-between gap-4">
          {/* Official Transparent Logo */}
          <Link
            href="/"
            className="relative flex items-center shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-[#D5AD3F] rounded-sm"
            aria-label="josiyar.in — The Guru of Kaliyuga, Home"
          >
            <Image
              src={SITE_CONFIG.logoPath}
              alt="josiyar.in® — The Guru of Kaliyuga official logo"
              width={3725}
              height={1443}
              priority
              className="h-10 sm:h-11 xl:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Horizontal Navigation */}
          <nav aria-label="Primary" className="hidden xl:flex items-center gap-5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);

              if ("hasDropdown" in item && item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={handleMouseEnterServices}
                    onMouseLeave={handleMouseLeaveServices}
                  >
                    <div className="flex items-center gap-0.5">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`text-[13px] font-medium tracking-[0.02em] py-2 transition-colors whitespace-nowrap ${
                          active
                            ? "text-[#006B4B] border-b-2 border-[#D5AD3F]"
                            : "text-[#0F241E] hover:text-[#006B4B]"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-label="Toggle Astrology Services menu"
                        aria-expanded={servicesOpenDesktop}
                        onClick={() =>
                          setServicesOpenPath((prev) =>
                            prev === pathname ? null : pathname
                          )
                        }
                        className="p-1 text-[#465A53] hover:text-[#006B4B] transition-colors rounded"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            servicesOpenDesktop ? "rotate-180 text-[#006B4B]" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {servicesOpenDesktop && (
                      <div
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[540px] z-50"
                        onMouseEnter={handleMouseEnterServices}
                        onMouseLeave={handleMouseLeaveServices}
                      >
                        <div className="rounded-md bg-[#FFFFFF] border border-[#D5AD3F]/40 shadow-[0_24px_48px_rgba(9,47,38,0.16)] p-5">
                          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#092F26]/10">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#006B4B]">
                              Specialised Areas of Expertise
                            </span>
                            <Link
                              href="/services"
                              className="text-xs font-medium text-[#092F26] hover:text-[#079E69] inline-flex items-center gap-1"
                            >
                              View All 10 Services
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                            {ASTROLOGY_SERVICES.map((srv) => (
                              <Link
                                key={srv.slug}
                                href={`/services/${srv.slug}`}
                                className={`group flex flex-col rounded px-2.5 py-2 transition-colors ${
                                  pathname === `/services/${srv.slug}`
                                    ? "bg-[#FAF8F1] text-[#006B4B]"
                                    : "hover:bg-[#FAF8F1] text-[#0F241E]"
                                }`}
                              >
                                <span className="text-[13px] font-medium group-hover:text-[#006B4B]">
                                  {srv.shortTitle}
                                </span>
                                <span className="text-[11px] text-[#465A53] line-clamp-1">
                                  {srv.tagline}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-[13px] font-medium tracking-[0.02em] py-2 transition-colors whitespace-nowrap ${
                    active
                      ? "text-[#006B4B] border-b-2 border-[#D5AD3F]"
                      : "text-[#0F241E] hover:text-[#006B4B]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Area */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/book"
              className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#006B4B] hover:bg-[#092F26] text-[#FFFFFF] border border-[#D5AD3F]/70 px-4 xl:px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-all duration-200 shadow-sm hover:shadow"
            >
              Book a Consultation
            </Link>

            {/* Mobile & Tablet Drawer Trigger */}
            <button
              type="button"
              onClick={openMobileDrawer}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className="xl:hidden inline-flex items-center gap-2 rounded-sm border border-[#092F26]/20 bg-[#FAF8F1] px-3 py-2.5 min-h-[44px] text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] hover:border-[#D5AD3F] transition-colors"
            >
              <Menu className="h-4 w-4 text-[#006B4B]" aria-hidden="true" />
              <span className="hidden xs:inline sm:inline">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Redesigned Premium Mobile & Tablet Navigation Drawer (native <dialog>) */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Site navigation"
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeMobileDrawer();
          }
        }}
        className="fixed inset-0 m-0 ml-auto h-dvh max-h-dvh w-[min(24rem,92vw)] max-w-none bg-[#092F26] text-[#FAF8F1] p-0 border-l border-[#D5AD3F]/35 shadow-2xl backdrop:bg-[#06211B]/75 backdrop:backdrop-blur-sm"
      >
        <div className="flex h-full flex-col justify-between overflow-y-auto">
          <div>
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#D5AD3F]/25 bg-[#06211B]">
              <div className="flex items-center gap-3">
                <div className="rounded bg-[#FAF8F1] px-2.5 py-1.5">
                  <Image
                    src={SITE_CONFIG.logoPath}
                    alt="josiyar.in®"
                    width={3725}
                    height={1443}
                    className="h-7 w-auto object-contain"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={closeMobileDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#D5AD3F]/35 text-[#E7CB78] hover:bg-[#FAF8F1]/10 transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Positioning Banner inside drawer */}
            <div className="px-5 py-3 bg-[#006B4B]/25 border-b border-[#D5AD3F]/20">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E7CB78]">
                The Guru of Kaliyuga
              </p>
              <p className="text-xs text-[#FAF8F1]/80 mt-0.5">
                VIP &amp; International Vedic Scientific Astrologer
              </p>
            </div>

            {/* Navigation Links */}
            <nav aria-label="Mobile Primary" className="px-4 py-4">
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.href);

                  if ("hasDropdown" in item && item.hasDropdown) {
                    return (
                      <li key={item.href} className="rounded-sm">
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            aria-current={active ? "page" : undefined}
                            className={`flex-1 px-3 py-3 text-base font-serif tracking-wide min-h-[48px] flex items-center ${
                              active ? "text-[#E7CB78] font-semibold" : "text-[#FAF8F1]"
                            }`}
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            onClick={() => setMobileServicesExpanded((p) => !p)}
                            aria-expanded={mobileServicesExpanded}
                            aria-label="Expand astrology services list"
                            className="h-11 w-11 inline-flex items-center justify-center text-[#E7CB78] hover:bg-[#FAF8F1]/10 rounded-sm"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-200 ${
                                mobileServicesExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        </div>

                        {mobileServicesExpanded && (
                          <ul className="mt-1 mb-2 ml-3 pl-3 border-l border-[#D5AD3F]/30 space-y-1">
                            {ASTROLOGY_SERVICES.map((srv) => (
                              <li key={srv.slug}>
                                <Link
                                  href={`/services/${srv.slug}`}
                                  aria-current={
                                    pathname === `/services/${srv.slug}` ? "page" : undefined
                                  }
                                  className={`block py-2 px-2.5 text-sm rounded-sm transition-colors ${
                                    pathname === `/services/${srv.slug}`
                                      ? "text-[#E7CB78] bg-[#FAF8F1]/10"
                                      : "text-[#FAF8F1]/80 hover:text-[#FAF8F1]"
                                  }`}
                                >
                                  {srv.shortTitle}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  }

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between px-3 py-3 min-h-[48px] rounded-sm font-serif text-base tracking-wide transition-colors ${
                          active
                            ? "bg-[#FAF8F1]/10 text-[#E7CB78] font-semibold border-l-2 border-[#D5AD3F]"
                            : "text-[#FAF8F1] hover:bg-[#FAF8F1]/5"
                        }`}
                      >
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Drawer Bottom Action Area */}
          <div className="p-5 border-t border-[#D5AD3F]/25 bg-[#06211B] space-y-3">
            <Link
              href="/book"
              className="flex w-full items-center justify-center rounded-sm bg-[#D5AD3F] hover:bg-[#E7CB78] text-[#092F26] px-4 py-3.5 min-h-[48px] text-xs font-bold tracking-[0.16em] uppercase transition-colors"
            >
              Book a Consultation
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-sm border border-[#D5AD3F]/40 text-[#FAF8F1] hover:border-[#D5AD3F] px-4 py-3 min-h-[48px] text-xs font-medium tracking-[0.08em] transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>WhatsApp: {SITE_CONFIG.whatsappNumberDisplay}</span>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
