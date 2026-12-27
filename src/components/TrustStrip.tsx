import React from "react";
import { TRUST_STRIP_ITEMS } from "@/lib/content";
import { ServiceIcon } from "./ServiceIcon";

export function TrustStrip() {
  return (
    <section
      aria-label="Core digital marketing capabilities"
      className="border-y border-[#E2E8F0] bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 lg:flex-row lg:justify-between">
          <p className="shrink-0 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
            Core Capabilities
          </p>
          <ul className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:flex lg:w-auto lg:flex-wrap lg:items-center lg:justify-end lg:gap-x-6 lg:gap-y-2">
            {TRUST_STRIP_ITEMS.map((item) => (
              <li
                key={item.label}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0]/80 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0A192F] transition-colors hover:border-[#2563EB]/30 hover:bg-[#EFF6FF] sm:text-[13px] lg:border-0 lg:bg-transparent lg:px-1.5 lg:py-1"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#EFF6FF] text-[#2563EB]">
                  <ServiceIcon name={item.icon} className="h-3.5 w-3.5" />
                </span>
                <span className="truncate">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
