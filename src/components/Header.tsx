"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { NAV_ITEMS, SERVICES } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { trackConversionEvent } from "@/lib/analytics";
import { Logo } from "./Logo";
import { ServiceIcon } from "./ServiceIcon";
import { useLeadModal } from "./LeadModalProvider";

const SERVICE_BADGE_STYLES: Record<string, string> = {
  "meta-ads": "bg-[#EFF6FF] text-[#0866FF] border-[#0866FF]/20",
  "google-ads": "bg-[#F0F9FF] text-[#2563EB] border-[#2563EB]/20",
  seo: "bg-[#ECFDF5] text-[#059669] border-[#059669]/20",
  "google-business-profile": "bg-[#FEF2F2] text-[#EA4335] border-[#EA4335]/20",
  "social-media-marketing": "bg-[#FDF2F8] text-[#C13584] border-[#C13584]/20",
  "website-creation": "bg-[#F1F5F9] text-[#0A192F] border-[#0A192F]/20",
  "landing-page-creation": "bg-[#EEF2FF] text-[#4F46E5] border-[#4F46E5]/20",
  "video-editing": "bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]/20",
  "image-graphic-creation": "bg-[#FAF5FF] text-[#9333EA] border-[#9333EA]/20",
};

interface HeaderProps {
  isSubpage?: boolean;
  defaultService?: string;
}

export function Header({ isSubpage = false, defaultService }: HeaderProps) {
  const { openLeadModal } = useLeadModal();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const getInitialRouteActive = () => {
    if (pathname.startsWith("/services")) return "services";
    if (pathname.startsWith("/why-choose-us")) return "why-choose-us";
    if (pathname.startsWith("/portfolio")) return "portfolio";
    if (pathname.startsWith("/our-process")) return "process";
    if (pathname.startsWith("/contact")) return "contact";
    return activeId;
  };

  const currentActiveId = pathname === "/" ? activeId : getInitialRouteActive();

  const resolveNavHref = (id: string, href: string) => {
    if (pathname === "/" && id === "services") return "#services";
    return href;
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isSubpage) return;
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.15, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isSubpage]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [servicesOpen]);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleCallClick = () => {
    trackConversionEvent({
      event: "phone_call_click",
      label: "header_call_now",
      dedupeKey: "header_call_now",
    });
  };

  return (
    <>
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-[0_6px_24px_-12px_rgba(10,25,47,0.12)]"
          : "bg-white/85 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <Link
          href={isSubpage ? "/" : "#home"}
          aria-label="DET Technology — Home"
          className="rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-[#2563EB]"
          onClick={() => setMobileOpen(false)}
        >
          <Logo />
        </Link>

        {/* Center: Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = currentActiveId === item.id;
            if (item.id === "services") {
              return (
                <div key={item.id} ref={dropdownRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    aria-expanded={servicesOpen}
                    aria-haspopup="menu"
                    aria-controls="desktop-services-dropdown"
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive || servicesOpen
                        ? "bg-[#EFF6FF] text-[#2563EB]"
                        : "text-[#0A192F]/80 hover:bg-slate-50 hover:text-[#2563EB]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {servicesOpen ? (
                    <div className="absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-2.5">
                    <div
                      id="desktop-services-dropdown"
                      role="menu"
                      aria-label="All digital marketing services"
                      className="animate-modal-enter overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-[0_24px_60px_-16px_rgba(10,25,47,0.24)] ring-1 ring-slate-900/5"
                    >
                      <div className="grid grid-cols-2 gap-1 p-3">
                        {SERVICES.map((service) => {
                          const badgeStyle =
                            SERVICE_BADGE_STYLES[service.id] ||
                            "bg-[#EFF6FF] text-[#2563EB] border-[#2563EB]/20";
                          const isCurrentService =
                            pathname === `/services/${service.id}`;
                          return (
                            <Link
                              key={service.id}
                              role="menuitem"
                              href={`/services/${service.id}`}
                              onClick={() => setServicesOpen(false)}
                              className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                                isCurrentService
                                  ? "bg-[#EFF6FF]"
                                  : "hover:bg-[#F8FAFC]"
                              }`}
                            >
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-transform duration-200 group-hover:scale-105 ${badgeStyle}`}
                              >
                                <ServiceIcon
                                  name={service.icon}
                                  className="h-4 w-4"
                                />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate font-heading text-[13px] font-bold text-[#0A192F] group-hover:text-[#2563EB]">
                                  {service.shortTitle}
                                </span>
                                <span className="block truncate text-[11px] font-medium text-slate-500">
                                  {service.accentNote}
                                </span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>

                      {/* Dropdown Footer Bar */}
                      <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
                        <Link
                          role="menuitem"
                          href="/#services"
                          onClick={() => setServicesOpen(false)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A192F] transition-colors hover:text-[#2563EB]"
                        >
                          <span>View All 9 Services</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setServicesOpen(false);
                            openLeadModal({
                              service: defaultService || "Complete Digital Marketing",
                              heading: "Get Free Strategy Consultation",
                              subheading:
                                "Not sure which service fits best? Tell us about your business and we'll guide you.",
                              source: "header_dropdown_cta",
                            });
                          }}
                          className="cursor-pointer rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                        >
                          Get Free Audit
                        </button>
                      </div>
                    </div>
                    </div>
                  ) : null}
                </div>
              );
            }
            return (
              <Link
                key={item.id}
                href={resolveNavHref(item.id, item.href)}
                aria-current={isActive ? "location" : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#2563EB] bg-[#EFF6FF]"
                    : "text-[#0A192F]/80 hover:text-[#2563EB] hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Call Now + Primary CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={siteConfig.contact.phoneHref}
            onClick={handleCallClick}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#0A192F] transition-colors hover:bg-[#EFF6FF] hover:text-[#2563EB]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="hidden xl:inline">Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => {
              trackConversionEvent({
                event: "cta_click",
                label: "header_get_free_audit",
                dedupeKey: "header_get_free_audit",
              });
              openLeadModal({
                service: defaultService,
                heading: "Get Your Free Digital Audit",
                subheading:
                  "Share your business details and website (if any). We'll review your growth opportunities and connect shortly.",
                source: "header_get_free_audit",
              });
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.6)] transition-all hover:bg-[#1D4ED8] hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Get Free Audit</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile & Tablet Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={siteConfig.contact.phoneHref}
            onClick={handleCallClick}
            aria-label="Call DET Technology"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#0A192F] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            <Phone className="h-4.5 w-4.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => {
              trackConversionEvent({
                event: "cta_click",
                label: "header_tablet_get_free_audit",
                dedupeKey: "header_tablet_get_free_audit",
              });
              openLeadModal({
                service: defaultService,
                heading: "Get Your Free Digital Audit",
                subheading:
                  "Share your business details and website (if any). We'll review your growth opportunities and connect shortly.",
                source: "header_tablet_get_free_audit",
              });
            }}
            className="hidden sm:inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
          >
            <span>Get Free Audit</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#0A192F] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`fixed inset-0 z-[60] bg-[#0A192F]/50 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden={!mobileOpen}
      />

      {/* Animated Mobile Navigation Drawer */}
      <aside
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        className={`fixed right-0 top-0 z-[70] flex h-dvh w-[84%] max-w-xs flex-col bg-white shadow-2xl transition-all duration-300 ease-out lg:hidden ${
          mobileOpen
            ? "visible translate-x-0 pointer-events-auto"
            : "invisible translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
          <Logo />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#0A192F] hover:bg-slate-50"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-5">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentActiveId === item.id;
              if (item.id === "services") {
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-expanded={mobileServicesOpen}
                      aria-controls="mobile-services-submenu"
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                        isActive || mobileServicesOpen
                          ? "bg-[#EFF6FF] text-[#2563EB]"
                          : "text-[#0A192F] hover:bg-slate-50"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {mobileServicesOpen ? (
                      <ul
                        id="mobile-services-submenu"
                        className="mt-1 space-y-0.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2"
                      >
                        {SERVICES.map((service) => {
                          const badgeStyle =
                            SERVICE_BADGE_STYLES[service.id] ||
                            "bg-[#EFF6FF] text-[#2563EB] border-[#2563EB]/20";
                          return (
                            <li key={service.id}>
                              <Link
                                href={`/services/${service.id}`}
                                onClick={() => {
                                  setMobileServicesOpen(false);
                                  setMobileOpen(false);
                                }}
                                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13.5px] font-medium text-[#0A192F] transition-colors hover:bg-white hover:text-[#2563EB]"
                              >
                                <span
                                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border ${badgeStyle}`}
                                >
                                  <ServiceIcon
                                    name={service.icon}
                                    className="h-3.5 w-3.5"
                                  />
                                </span>
                                <span className="truncate">
                                  {service.shortTitle}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                        <li className="border-t border-[#E2E8F0] pt-1">
                          <Link
                            href="/#services"
                            onClick={() => {
                              setMobileServicesOpen(false);
                              setMobileOpen(false);
                            }}
                            className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-bold text-[#2563EB] hover:bg-white"
                          >
                            <span>View All 9 Services</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </li>
                      </ul>
                    ) : null}
                  </li>
                );
              }
              return (
                <li key={item.id}>
                  <Link
                    href={resolveNavHref(item.id, item.href)}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                      isActive
                        ? "bg-[#EFF6FF] text-[#2563EB]"
                        : "text-[#0A192F] hover:bg-slate-50"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-2.5 border-t border-[#E2E8F0] bg-[#F8FAFC] p-5">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              trackConversionEvent({
                event: "cta_click",
                label: "mobile_drawer_get_free_audit",
                dedupeKey: "mobile_drawer_get_free_audit",
              });
              openLeadModal({
                service: defaultService,
                heading: "Get Your Free Digital Audit",
                subheading:
                  "Share your business details and website (if any). We'll review your growth opportunities and connect shortly.",
                source: "mobile_drawer_get_free_audit",
              });
            }}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1D4ED8] sm:hidden"
          >
            <span>Get Free Audit</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <a
            href={siteConfig.contact.phoneHref}
            onClick={() => {
              setMobileOpen(false);
              handleCallClick();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-semibold text-[#0A192F] hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            <Phone className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            <span>Call Now</span>
          </a>
        </div>
      </aside>
    </>
  );
}
