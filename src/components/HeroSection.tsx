"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { trackConversionEvent } from "@/lib/analytics";
import { HeroDashboardVisual } from "./HeroDashboardVisual";
import { useLeadModal } from "./LeadModalProvider";

const TRUST_INDICATORS = [
  "Performance-Driven Strategies",
  "Transparent Reporting",
  "Dedicated Growth Team",
];

export function HeroSection() {
  const { openLeadModal } = useLeadModal();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-6 pb-8 sm:pt-14 sm:pb-18 lg:pt-16 lg:pb-24"
    >
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="hero-grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#EFF6FF] blur-3xl opacity-80"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column: High-Conversion Copy */}
        <div className="min-w-0 lg:col-span-6">
          <div className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-[#2563EB]/20 bg-[#EFF6FF] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[#2563EB] sm:rounded-full sm:px-3.5 sm:text-[11px] sm:tracking-[0.08em]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true" />
            <span className="leading-snug">
              4 Years of Digital Excellence | Your Growth, Our Strategy
            </span>
          </div>

          <h1 className="mt-5 font-heading text-[30px] font-extrabold leading-[1.12] tracking-tight text-[#0A192F] sm:text-[40px] lg:text-[44px] xl:text-[48px]">
            <span className="text-[#2563EB]">
              Accelerate Your Business Growth
            </span>{" "}
            with Performance Marketing &amp; Smart Digital Solutions
          </h1>

          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#475569] sm:mt-5 sm:text-[16.5px]">
            With 4 years of excellence in digital marketing, DET Technology
            helps businesses grow smarter, reach the right audience, and
            generate more customers. From high-performing Google &amp; Meta Ads
            to SEO, conversion-focused websites, Google Business Profile
            optimization, and creative branding — we combine powerful
            strategies, smart technology, and data-driven marketing to turn your
            digital presence into measurable business growth.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => {
                trackConversionEvent({
                  event: "cta_click",
                  label: "hero_get_strategy_call",
                  dedupeKey: "hero_get_strategy_call",
                });
                openLeadModal({
                  heading: "Book a Free Strategy Call",
                  subheading:
                    "Tell us about your business goals and we'll map out a tailored paid + organic growth plan.",
                  source: "hero_get_strategy_call",
                });
              }}
              className="shadow-glow-blue inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-[#1D4ED8] hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Get a Free Strategy Call</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={siteConfig.contact.phoneHref}
              onClick={() =>
                trackConversionEvent({
                  event: "phone_call_click",
                  label: "hero_call_us_now",
                  dedupeKey: "hero_call_us_now",
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0A192F] shadow-sm transition-all hover:border-[#2563EB]/40 hover:bg-[#EFF6FF]/60 hover:text-[#2563EB]"
            >
              <Phone className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              <span>Call Us Now</span>
            </a>
          </div>

          <p className="mt-3.5 text-sm font-medium text-slate-500">
            No obligation. Let&apos;s discuss your growth opportunities.
          </p>

          {/* Trust Indicators */}
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-[#E2E8F0] pt-6">
            {TRUST_INDICATORS.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#0A192F]"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#2563EB]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Analytics Growth Visual */}
        <div className="min-w-0 lg:col-span-6">
          <HeroDashboardVisual />
        </div>
      </div>
    </section>
  );
}
