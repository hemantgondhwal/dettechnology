"use client";

import React from "react";
import {
  ArrowRight,
  GraduationCap,
  MapPin,
  ShoppingBag,
  Sparkles,
  ImageIcon,
  CheckCircle2,
} from "lucide-react";
import { CASE_STUDIES, type CaseStudyItem } from "@/lib/content";
import { trackConversionEvent } from "@/lib/analytics";
import { useLeadModal } from "./LeadModalProvider";

function CaseStudyVisual({ item }: { item: CaseStudyItem }) {
  const Icon =
    item.theme === "local"
      ? MapPin
      : item.theme === "ecommerce"
        ? ShoppingBag
        : GraduationCap;

  return (
    <div className="relative overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#0A192F] via-[#0F2547] to-[#1D4ED8]/90 p-5 text-white">
      <div
        aria-hidden="true"
        className="navy-grid-pattern pointer-events-none absolute inset-0 opacity-70"
      />
      <div className="relative flex items-start justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-100">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          Illustrative Concept
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-blue-100 backdrop-blur-sm">
          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
        </span>
      </div>

      {/* Reserved Screenshot / Campaign Preview Frame */}
      <div className="relative mt-4 rounded-xl border border-dashed border-white/25 bg-white/[0.06] p-3.5 backdrop-blur-sm">
        <div className="flex items-center justify-between text-[10px] font-medium text-blue-100/90">
          <span className="inline-flex items-center gap-1.5">
            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {item.screenshotPlaceholderLabel}
          </span>
          <span className="rounded bg-white/15 px-1.5 py-0.5 text-[9px] uppercase tracking-wider">
            Editable
          </span>
        </div>

        {/* Clean visual schematic bars (no fake metrics) */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-white/10 px-2.5 py-2">
            <div className="h-1.5 w-10 rounded-full bg-blue-300/60" />
            <div className="mt-1.5 h-2 w-full rounded bg-white/25" />
          </div>
          <div className="rounded-lg bg-white/10 px-2.5 py-2">
            <div className="h-1.5 w-10 rounded-full bg-blue-300/60" />
            <div className="mt-1.5 h-2 w-4/5 rounded bg-white/25" />
          </div>
          <div className="rounded-lg bg-white/10 px-2.5 py-2">
            <div className="h-1.5 w-10 rounded-full bg-blue-300/60" />
            <div className="mt-1.5 h-2 w-11/12 rounded bg-white/25" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function PortfolioSection() {
  const { openLeadModal } = useLeadModal();

  return (
    <section
      id="portfolio"
      className="border-b border-[#CBD5E1]/80 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
              Our Work
            </p>
            <h2 className="mt-2.5 font-heading text-3xl font-extrabold tracking-tight text-[#0A192F] sm:text-4xl">
              Strategies That Turn Marketing Into Business Growth
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-[#475569] sm:text-[17px]">
              Explore how the right combination of digital marketing, creativity,
              and optimization can support business growth.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              trackConversionEvent({
                event: "cta_click",
                label: "portfolio_discuss_project",
                dedupeKey: "portfolio_discuss_project",
              });
              openLeadModal({
                heading: "Discuss Your Project",
                subheading:
                  "Share what you'd like to build or promote. Our team will reach out with a tailored approach.",
                source: "portfolio_discuss_project",
              });
            }}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8] hover:-translate-y-0.5"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Transparency Note */}
        <div className="mt-7 rounded-xl border border-[#2563EB]/25 bg-[#EFF6FF] px-4 py-3 text-xs leading-relaxed text-[#0A192F] shadow-[0_2px_8px_-4px_rgba(37,99,235,0.18)] sm:text-[13px]">
          <strong className="font-semibold text-[#2563EB]">
            Transparency note:
          </strong>{" "}
          The case studies below are illustrative strategy concepts demonstrating
          how DET Technology structures multi-channel campaigns. No client
          results, ROAS, or enquiry figures are fabricated — verified metrics
          and screenshots can be added as client campaigns are approved for
          publishing.
        </div>

        {/* 3 Case Study Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#CBD5E1]/90 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/45 hover:shadow-card-hover"
            >
              <CaseStudyVisual item={study} />

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                  {study.category}
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold text-[#0A192F]">
                  {study.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-slate-600">
                  {study.showcase}
                </p>

                {/* Service Chips */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {study.services.map((service) => (
                    <span
                      key={service}
                      className="rounded-lg border border-[#CBD5E1]/80 bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-[#0A192F]"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                {/* Strategy Blueprint Bullets */}
                <ul className="mt-5 flex-1 space-y-2.5 border-t border-[#CBD5E1]/65 pt-4">
                  {study.focusAreas.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#475569]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Reserved Verified Metrics Slot */}
                <div className="mt-5 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-[11px] font-medium text-slate-600">
                  {study.metricPlaceholderLabel}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
