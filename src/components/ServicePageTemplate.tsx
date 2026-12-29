"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Layers,
  Phone,
  Sparkles,
} from "lucide-react";
import type { ServicePageData } from "@/lib/service-pages-all";
import { ALL_SERVICE_PAGES } from "@/lib/service-pages-all";
import { siteConfig } from "@/lib/site-config";
import { trackConversionEvent } from "@/lib/analytics";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingActions } from "./FloatingActions";
import { ContactSection } from "./ContactSection";
import { LeadModalProvider, useLeadModal } from "./LeadModalProvider";
import { ServiceCreativeBanner } from "./ServiceCreativeBanner";

function ServicePageInner({ service }: { service: ServicePageData }) {
  const { openLeadModal } = useLeadModal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const relatedServices = service.relatedSlugs
    .map((slug) => ALL_SERVICE_PAGES.find((item) => item.slug === slug))
    .filter((item): item is ServicePageData => Boolean(item));

  const openServiceModal = (source: string, heading?: string) => {
    trackConversionEvent({
      event: "cta_click",
      label: source,
      service: service.formOption,
    });
    openLeadModal({
      service: service.formOption,
      heading: heading || `Get Free ${service.shortTitle} Audit`,
      subheading: `Share your business details and we'll discuss a tailored ${service.shortTitle} strategy.`,
      source,
    });
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header isSubpage defaultService={service.formOption} />

      <main id="main-content">
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden border-b border-[#CBD5E1]/80 bg-white pt-6 pb-9 sm:pt-12 sm:pb-18">
          <div
            aria-hidden="true"
            className="hero-grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_30%,transparent_75%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-[380px] w-[380px] rounded-full bg-[#EFF6FF] blur-3xl opacity-80"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-[13px]">
                <li>
                  <Link
                    href="/"
                    className="transition-colors hover:text-[#2563EB]"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                </li>
                <li>
                  <Link
                    href="/#services"
                    className="transition-colors hover:text-[#2563EB]"
                  >
                    Services
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                </li>
                <li
                  aria-current="page"
                  className="font-semibold text-[#0A192F]"
                >
                  {service.shortTitle}
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Copy */}
              <div className="min-w-0 lg:col-span-7">
                <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#2563EB] sm:text-xs">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>{service.heroEyebrow}</span>
                </div>

                <h1 className="mt-4 font-heading text-[30px] font-extrabold leading-[1.12] tracking-tight text-[#0A192F] sm:text-[40px] lg:text-[46px]">
                  {service.heroHeading}{" "}
                  <span className="text-[#2563EB]">
                    {service.heroHighlight}
                  </span>
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-[17px]">
                  {service.heroDescription}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() =>
                      openServiceModal(`service_hero_${service.slug}`)
                    }
                    className="shadow-glow-blue inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-[#1D4ED8] hover:-translate-y-0.5"
                  >
                    <span>Get Free {service.shortTitle} Audit</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={siteConfig.contact.phoneHref}
                    onClick={() =>
                      trackConversionEvent({
                        event: "phone_call_click",
                        label: `service_hero_call_${service.slug}`,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0A192F] shadow-sm transition-all hover:border-[#2563EB]/45 hover:bg-[#EFF6FF]/60 hover:text-[#2563EB]"
                  >
                    <Phone
                      className="h-4 w-4 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>Call Us Now</span>
                  </a>
                </div>

                <ul className="mt-7 grid grid-cols-1 gap-2.5 border-t border-[#CBD5E1]/75 pt-6 sm:grid-cols-3 sm:gap-4">
                  {service.heroHighlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs font-medium leading-snug text-[#0A192F] sm:text-[13px]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Branded Visual Card */}
              <div className="min-w-0 lg:col-span-5">
                <div className="shadow-panel overflow-hidden rounded-2xl border border-[#CBD5E1]/90 bg-white">
                  <ServiceCreativeBanner
                    serviceId={service.slug}
                    accentNote={service.accentNote}
                  />
                  <div className="p-5 sm:p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                      Service Snapshot
                    </p>
                    <h2 className="mt-1.5 font-heading text-lg font-bold text-[#0A192F]">
                      {service.shortTitle} by DET Technology
                    </h2>
                    <ul className="mt-4 space-y-2.5 border-t border-[#CBD5E1]/65 pt-4">
                      {service.deliverables.slice(0, 4).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#475569] sm:text-[13px]"
                        >
                          <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
                            <Check className="h-2.5 w-2.5" aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() =>
                        openServiceModal(
                          `service_snapshot_${service.slug}`,
                          `Request ${service.shortTitle} Proposal`,
                        )
                      }
                      className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0A192F] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
                    >
                      <span>Request Custom Strategy</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CHALLENGES WE SOLVE */}
        <section className="border-b border-[#CBD5E1]/80 bg-[#F8FAFC] py-9 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                Common Challenges
              </p>
              <h2 className="mt-2.5 font-heading text-2xl font-extrabold tracking-tight text-[#0A192F] sm:text-3xl lg:text-4xl">
                {service.challengesHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                {service.challengesSubheading}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {service.challenges.map((challenge) => (
                <div
                  key={challenge.title}
                  className="flex flex-col rounded-2xl border border-[#CBD5E1]/90 bg-white p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-card-hover"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-600">
                    <AlertTriangle className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-base font-bold leading-snug text-[#0A192F]">
                    {challenge.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {challenge.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. SIDE-BY-SIDE COMPARISON */}
        <section className="border-b border-[#CBD5E1]/80 bg-white py-9 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                Strategic Comparison
              </p>
              <h2 className="mt-2.5 font-heading text-2xl font-extrabold tracking-tight text-[#0A192F] sm:text-3xl lg:text-4xl">
                {service.comparisonHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                {service.comparisonSubheading}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {[service.comparisonLeft, service.comparisonRight].map((side) => {
                const isHighlighted = Boolean(side.highlighted);
                return (
                  <div
                    key={side.title}
                    className={`flex flex-col rounded-2xl p-6 sm:p-7 ${
                      isHighlighted
                        ? "navy-grid-pattern border border-[#1E3A5F] bg-[#0A192F] text-white shadow-[0_24px_56px_-18px_rgba(10,25,47,0.45)] ring-1 ring-[#2563EB]/25"
                        : "border border-[#CBD5E1]/90 bg-[#F8FAFC] text-[#0A192F] shadow-card"
                    }`}
                  >
                    <p
                      className={`text-[11px] font-bold uppercase tracking-[0.14em] ${
                        isHighlighted ? "text-blue-300" : "text-slate-500"
                      }`}
                    >
                      {isHighlighted ? "Recommended Approach" : "Comparison"}
                    </p>
                    <h3
                      className={`mt-2 font-heading text-xl font-bold sm:text-2xl ${
                        isHighlighted ? "text-white" : "text-[#0A192F]"
                      }`}
                    >
                      {side.title}
                    </h3>
                    <p
                      className={`mt-1 text-sm ${
                        isHighlighted ? "text-slate-300" : "text-[#475569]"
                      }`}
                    >
                      {side.subtitle}
                    </p>

                    <ul
                      className={`mt-5 flex-1 space-y-3 border-t pt-5 ${
                        isHighlighted ? "border-white/15" : "border-[#CBD5E1]/70"
                      }`}
                    >
                      {side.points.map((pt) => (
                        <li
                          key={pt}
                          className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                            isHighlighted ? "text-slate-100" : "text-[#475569]"
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              isHighlighted
                                ? "bg-[#2563EB] text-white"
                                : "bg-white border border-[#CBD5E1] text-slate-500"
                            }`}
                          >
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <p
                      className={`mt-6 rounded-xl px-3.5 py-2.5 text-xs font-medium leading-relaxed ${
                        isHighlighted
                          ? "bg-white/10 text-blue-100"
                          : "border border-[#CBD5E1]/70 bg-white text-slate-600"
                      }`}
                    >
                      <strong className="font-semibold">Best for:</strong>{" "}
                      {side.bestFor}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. WHAT IS IT & HOW IT WORKS */}
        <section className="border-b border-[#CBD5E1]/80 bg-[#F8FAFC] py-9 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                  How It Works
                </p>
                <h2 className="mt-2.5 font-heading text-2xl font-extrabold tracking-tight text-[#0A192F] sm:text-3xl lg:text-4xl">
                  {service.explainerHeading}
                </h2>
                <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#475569] sm:text-base">
                  {service.explainerParagraphs.map((para) => (
                    <p key={para.slice(0, 24)}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="space-y-4 lg:col-span-6">
                {service.explainerKeyFacts.map((fact, idx) => (
                  <div
                    key={fact.label}
                    className="flex items-start gap-4 rounded-2xl border border-[#CBD5E1]/90 bg-white p-5 shadow-card"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2563EB]/20 bg-[#EFF6FF] font-heading text-sm font-extrabold text-[#2563EB]">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#0A192F]">
                        {fact.label}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                        {fact.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. CAMPAIGN TYPES / FORMATS */}
        <section className="border-b border-[#CBD5E1]/80 bg-white py-9 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                Formats &amp; Capabilities
              </p>
              <h2 className="mt-2.5 font-heading text-2xl font-extrabold tracking-tight text-[#0A192F] sm:text-3xl lg:text-4xl">
                {service.formatsHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                {service.formatsSubheading}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {service.formats.map((format) => (
                <article
                  key={format.title}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#CBD5E1]/90 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/50 hover:shadow-card-hover"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#2563EB]/30 via-[#2563EB]/50 to-[#1D4ED8]/30 transition-all group-hover:from-[#2563EB] group-hover:to-[#1D4ED8]"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#2563EB]/15 bg-[#EFF6FF] text-[#2563EB]">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-[#CBD5E1]/80 bg-[#F8FAFC] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                      {format.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#0A192F]">
                    {format.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">
                    {format.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. KEY BENEFITS + INCLUDED DELIVERABLES */}
        <section className="border-b border-[#CBD5E1]/80 bg-[#F8FAFC] py-9 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                Why It Works
              </p>
              <h2 className="mt-2.5 font-heading text-2xl font-extrabold tracking-tight text-[#0A192F] sm:text-3xl lg:text-4xl">
                {service.benefitsHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                {service.benefitsSubheading}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {service.benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-2xl border border-[#CBD5E1]/90 bg-white p-5 shadow-card transition-all hover:border-[#2563EB]/40 hover:shadow-card-hover"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#0A192F]">
                        {benefit.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Deliverables Checklist Card */}
            <div className="mt-12 rounded-2xl border border-[#CBD5E1]/90 bg-white p-6 shadow-panel sm:p-8 lg:p-10">
              <div className="flex flex-col items-start justify-between gap-4 border-b border-[#CBD5E1]/70 pb-6 lg:flex-row lg:items-center">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    What&apos;s Included
                  </p>
                  <h2 className="mt-1.5 font-heading text-2xl font-bold text-[#0A192F]">
                    {service.deliverablesHeading}
                  </h2>
                  <p className="mt-1 text-sm text-[#475569]">
                    {service.deliverablesSubheading}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openServiceModal(
                      `service_deliverables_${service.slug}`,
                      `Get ${service.shortTitle} Pricing & Plan`,
                    )
                  }
                  className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8]"
                >
                  <span>Request Custom Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0A192F]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 7. 4-STEP EXECUTION PROCESS */}
        <section className="border-b border-[#CBD5E1]/80 bg-white py-9 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                Our Process
              </p>
              <h2 className="mt-2.5 font-heading text-2xl font-extrabold tracking-tight text-[#0A192F] sm:text-3xl lg:text-4xl">
                How We Execute {service.shortTitle}
              </h2>
            </div>

            <div className="relative mt-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-7 hidden h-[2px] bg-gradient-to-r from-[#2563EB]/25 via-[#2563EB] to-[#2563EB]/25 lg:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 left-[27px] top-10 w-[2px] bg-gradient-to-b from-[#2563EB] via-[#2563EB]/50 to-[#2563EB]/15 lg:hidden"
              />
              <ol className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-7">
                {service.processSteps.map((step) => (
                  <li
                    key={step.number}
                    className="relative flex flex-row items-start gap-5 lg:flex-col lg:items-center lg:text-center"
                  >
                    <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#2563EB] font-heading text-base font-extrabold text-white shadow-[0_8px_22px_-4px_rgba(37,99,235,0.55)] ring-4 ring-[#EFF6FF]">
                      {step.number}
                    </div>
                    <div className="flex-1 rounded-2xl border border-[#CBD5E1]/90 bg-white p-5 shadow-card lg:mt-3 lg:w-full">
                      <h3 className="font-heading text-lg font-bold text-[#0A192F]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 8. SERVICE-SPECIFIC FAQs */}
        <section className="border-b border-[#CBD5E1]/80 bg-[#F8FAFC] py-9 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Frequently Asked Questions
              </p>
              <h2 className="mt-2.5 font-heading text-2xl font-extrabold tracking-tight text-[#0A192F] sm:text-3xl lg:text-4xl">
                {service.shortTitle} FAQs
              </h2>
            </div>

            <div className="mt-10 space-y-3">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                const panelId = `service-faq-panel-${idx}`;
                const btnId = `service-faq-btn-${idx}`;
                return (
                  <div
                    key={faq.question}
                    className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                      isOpen
                        ? "border-[#2563EB]/50 shadow-card-hover ring-1 ring-[#2563EB]/10"
                        : "border-[#CBD5E1]/90 shadow-card hover:border-[#2563EB]/35"
                    }`}
                  >
                    <h3>
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                      >
                        <span className="font-heading text-[15px] font-bold text-[#0A192F] sm:text-base">
                          {faq.question}
                        </span>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                            isOpen
                              ? "rotate-180 bg-[#2563EB] text-white"
                              : "bg-[#EFF6FF] text-[#2563EB]"
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      hidden={!isOpen}
                      className="border-t border-[#CBD5E1]/65 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-[#475569] sm:px-6 sm:text-[15px]"
                    >
                      {faq.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9. RELATED SERVICES (Internal SEO Linking) */}
        <section className="border-b border-[#CBD5E1]/80 bg-white py-9 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                  Explore More Services
                </p>
                <h2 className="mt-1.5 font-heading text-2xl font-extrabold text-[#0A192F]">
                  Services That Pair Well With {service.shortTitle}
                </h2>
              </div>
              <Link
                href="/#services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                <span>View All 9 Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#CBD5E1]/90 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/50 hover:shadow-card-hover"
                >
                  <ServiceCreativeBanner
                    serviceId={rel.slug}
                    accentNote={rel.accentNote}
                  />
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-heading text-base font-bold text-[#0A192F]">
                      {rel.shortTitle}
                    </h3>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
                      <span>Explore Service</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 10. INLINE CONTACT SECTION (Pre-selected to this service) */}
        <ContactSection selectedService={service.formOption} />
      </main>

      <Footer />
      <FloatingActions />
    </>
  );
}

export function ServicePageTemplate({ service }: { service: ServicePageData }) {
  return (
    <LeadModalProvider>
      <ServicePageInner service={service} />
    </LeadModalProvider>
  );
}
