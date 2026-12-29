"use client";

import React from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  Compass,
  Layers,
  Target,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/lib/content";
import { trackConversionEvent } from "@/lib/analytics";
import { useLeadModal } from "./LeadModalProvider";

function ValueIcon({ icon }: { icon: "target" | "bar-chart" | "layers" | "compass" }) {
  switch (icon) {
    case "target":
      return <Target className="h-5 w-5" aria-hidden="true" />;
    case "bar-chart":
      return <BarChart3 className="h-5 w-5" aria-hidden="true" />;
    case "layers":
      return <Layers className="h-5 w-5" aria-hidden="true" />;
    case "compass":
      return <Compass className="h-5 w-5" aria-hidden="true" />;
  }
}

export function WhyChooseSection() {
  const { openLeadModal } = useLeadModal();

  return (
    <section
      id="why-choose-us"
      className="border-b border-[#CBD5E1]/80 bg-white py-9 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left Column: Dark Navy Feature Card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="navy-grid-pattern relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#0A192F] p-7 text-white shadow-[0_24px_56px_-18px_rgba(10,25,47,0.5)] ring-1 ring-[#2563EB]/20 sm:p-9">
              {/* Subtle Royal Blue Glow Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-gradient-to-br from-[#2563EB]/45 to-transparent blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-[#1D4ED8]/25 blur-2xl"
              />

              <div className="relative">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-200">
                  Why DET Technology
                </p>

                <h2 className="mt-5 font-heading text-2xl font-extrabold leading-[1.18] tracking-tight text-white sm:text-3xl lg:text-[34px]">
                  Your Growth Partner, Not Just Another Marketing Agency.
                </h2>

                <p className="mt-4 text-[15px] leading-relaxed text-slate-300 sm:text-base">
                  We combine strategy, technology, creative thinking, and
                  performance marketing to help businesses build a stronger
                  digital presence and generate meaningful business
                  opportunities.
                </p>

                <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                  {[
                    "Aligned around qualified enquiries & real business goals",
                    "Unified team across paid media, SEO, web & creative",
                    "Built for Indian startups, SMEs, e-commerce & local brands",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/30 text-blue-300">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-8">
                <button
                  type="button"
                  onClick={() => {
                    trackConversionEvent({
                      event: "cta_click",
                      label: "why_choose_lets_grow_together",
                      dedupeKey: "why_choose_lets_grow_together",
                    });
                    openLeadModal({
                      heading: "Let's Grow Together",
                      subheading:
                        "Tell us about your business and marketing goals. Our team will connect to plan the right strategy.",
                      source: "why_choose_lets_grow_together",
                    });
                  }}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.65)] transition-all hover:bg-[#1D4ED8] hover:-translate-y-0.5"
                >
                  <span>Let&apos;s Grow Together</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Four Value Propositions */}
          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.number}
                className="group flex flex-col rounded-2xl border border-[#CBD5E1]/90 bg-[#F8FAFC]/50 p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2563EB]/45 hover:bg-white hover:shadow-card-hover"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2563EB]/15 bg-[#EFF6FF] text-[#2563EB] shadow-[0_2px_6px_-2px_rgba(37,99,235,0.2)] transition-all group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white">
                    <ValueIcon icon={item.icon} />
                  </div>
                  <span className="font-heading text-xs font-extrabold tracking-widest text-slate-300 transition-colors group-hover:text-[#2563EB]/60">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-lg font-bold leading-snug text-[#0A192F]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
