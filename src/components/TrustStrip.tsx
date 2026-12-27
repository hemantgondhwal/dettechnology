import React from "react";
import { TRUST_STRIP_ITEMS } from "@/lib/content";
import { ServiceIcon } from "./ServiceIcon";

export function TrustStrip() {
  return (
    <section
      aria-label="Core digital marketing capabilities"
      className="border-y border-[#CBD5E1]/90 bg-white shadow-[0_2px_10px_-6px_rgba(10,25,47,0.08)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 lg:flex-row lg:justify-between">
          <p className="shrink-0 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
            Core Capabilities
          </p>
          <ul className="flex w-full flex-wrap items-center justify-center gap-2.5 lg:w-auto lg:justify-end lg:gap-x-5 lg:gap-y-2">
            {TRUST_STRIP_ITEMS.map((item) => (
              <li
                key={item.label}
                className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1]/85 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0A192F] shadow-[0_1px_2px_rgba(10,25,47,0.05)] transition-all hover:border-[#2563EB]/40 hover:bg-[#EFF6FF] sm:text-[13px] lg:border-[#E2E8F0]/80 lg:bg-white lg:px-2.5 lg:py-1.5"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#EFF6FF] text-[#2563EB]">
                  <ServiceIcon name={item.icon} className="h-3.5 w-3.5" />
                </span>
                <span className="leading-tight">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
