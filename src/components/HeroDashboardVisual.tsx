import React from "react";
import {
  Activity,
  BarChart3,
  Globe,
  Layers,
  MapPin,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";

export function HeroDashboardVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] py-4 sm:py-6">
      {/* Subtle ambient gradient shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-2 h-56 w-56 rounded-full bg-gradient-to-br from-[#2563EB]/18 to-[#EFF6FF] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 bottom-4 h-44 w-44 rounded-full bg-gradient-to-tr from-[#0A192F]/10 to-[#2563EB]/15 blur-2xl"
      />

      {/* Main Analytics Framework Mockup */}
      <div className="shadow-panel relative min-w-0 overflow-hidden rounded-2xl border border-[#CBD5E1]/90 bg-white p-3.5 sm:p-5">
        {/* Mockup Header */}
        <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0A192F] text-white">
              <BarChart3 className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-heading text-xs font-bold text-[#0A192F] sm:text-sm">
                Growth Strategy Console
              </p>
              <p className="truncate text-[11px] text-slate-500">
                Illustrative Campaign Framework
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#2563EB] sm:gap-1.5 sm:px-2.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] animate-pulse-soft" />
            Live Model
          </span>
        </div>

        {/* Upward Growth Curve Chart */}
        <div className="mt-4 rounded-xl border border-[#CBD5E1]/80 bg-[#F8FAFC] p-3.5 shadow-[inset_0_1px_2px_rgba(10,25,47,0.03)] sm:p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-slate-500">
                Growth Momentum Trajectory
              </p>
              <p className="mt-0.5 font-heading text-sm font-bold leading-snug text-[#0A192F]">
                Paid + Organic Funnel Alignment
              </p>
            </div>
            <div className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg bg-white px-2 py-1 text-[11px] font-semibold text-[#2563EB] border border-[#E2E8F0]">
              <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Compounding</span>
            </div>
          </div>

          {/* Vector Growth Area Graph */}
          <div className="mt-3 h-[126px] w-full sm:h-[144px]">
            <svg
              viewBox="0 0 420 140"
              className="h-full w-full overflow-visible"
              role="img"
              aria-label="Illustrative upward digital marketing growth trajectory combining paid ads and SEO"
            >
              <defs>
                <linearGradient id="areaPrimary" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
                </linearGradient>
                <linearGradient id="areaSecondary" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0A192F" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#0A192F" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Horizontal guide lines */}
              {[25, 58, 91, 124].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="420"
                  y2={y}
                  stroke="#E2E8F0"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
              ))}

              {/* Organic SEO steady curve */}
              <path
                d="M0 116 C65 112, 125 104, 185 90 C250 76, 325 60, 420 42 L420 124 L0 124 Z"
                fill="url(#areaSecondary)"
              />
              <path
                d="M0 116 C65 112, 125 104, 185 90 C250 76, 325 60, 420 42"
                fill="none"
                stroke="#0A192F"
                strokeOpacity="0.45"
                strokeWidth="2"
                strokeDasharray="5 4"
                strokeLinecap="round"
              />

              {/* Combined funnel growth curve */}
              <path
                d="M0 108 C55 102, 105 84, 165 76 C225 68, 285 44, 345 28 C375 20, 398 15, 420 12 L420 124 L0 124 Z"
                fill="url(#areaPrimary)"
              />
              <path
                d="M0 108 C55 102, 105 84, 165 76 C225 68, 285 44, 345 28 C375 20, 398 15, 420 12"
                fill="none"
                stroke="#2563EB"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Data nodes */}
              <circle cx="165" cy="76" r="4" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />
              <circle cx="290" cy="43" r="4" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />
              <circle cx="420" cy="12" r="5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2.5" />

              {/* Stage labels */}
              <text x="0" y="138" fill="#64748B" fontSize="10" fontWeight="600">
                Audit
              </text>
              <text x="128" y="138" fill="#64748B" fontSize="10" fontWeight="600">
                Launch
              </text>
              <text x="255" y="138" fill="#64748B" fontSize="10" fontWeight="600">
                Optimize
              </text>
              <text x="386" y="138" fill="#2563EB" fontSize="10" fontWeight="700">
                Scale
              </text>
            </svg>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-4 text-[10px] font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
              Combined Acquisition
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-3 bg-[#0A192F]/50" />
              Organic SEO Foundation
            </span>
          </div>
        </div>

        {/* Channel Mix & SEO Ranking Snapshot */}
        <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Active Channels */}
          <div className="rounded-xl border border-[#CBD5E1]/80 bg-white p-3 shadow-[0_1px_3px_rgba(10,25,47,0.05)]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#0A192F]">
                Marketing Channels
              </span>
              <Layers className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            </div>
            <div className="mt-2.5 space-y-2">
              {[
                { label: "Google Ads (Search)", width: "86%" },
                { label: "Meta Ads (Social)", width: "74%" },
                { label: "SEO & Local Maps", width: "68%" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-[10px] font-medium text-slate-600">
                    <span>{item.label}</span>
                    <span className="text-[#2563EB]">Active</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#EFF6FF]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#1D4ED8]"
                      style={{ width: item.width }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SEO Ranking Visual */}
          <div className="rounded-xl border border-[#CBD5E1]/80 bg-white p-3 shadow-[0_1px_3px_rgba(10,25,47,0.05)]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#0A192F]">
                Search Visibility Focus
              </span>
              <Search className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            </div>
            <div className="mt-2.5 space-y-1.5">
              {[
                { kw: "High-Intent Service Terms", tag: "On-Page" },
                { kw: "Google Business Profile", tag: "Local Map" },
                { kw: "Technical Core Vitals", tag: "Speed" },
              ].map((row) => (
                <div
                  key={row.kw}
                  className="flex items-center justify-between gap-2 rounded-lg bg-[#F8FAFC] px-2.5 py-1.5 text-[10px]"
                >
                  <span className="truncate font-medium text-[#0A192F]">
                    {row.kw}
                  </span>
                  <span className="shrink-0 rounded bg-[#EFF6FF] px-1.5 py-0.5 font-semibold text-[#2563EB]">
                    {row.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Channel Icons Bar */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#0A192F] px-3.5 py-2.5 text-white">
          <span className="text-[11px] font-medium text-slate-300">
            Connected Growth Stack
          </span>
          <div className="flex items-center gap-2.5">
            {[
              { icon: Search, label: "Search" },
              { icon: Globe, label: "Web" },
              { icon: MapPin, label: "Local" },
              { icon: Sparkles, label: "Creative" },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                title={label}
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-blue-200"
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Card 1: Top-Right Conversion Architecture */}
      <div className="animate-float-slow shadow-card absolute -right-2 -top-3 hidden rounded-xl border border-[#CBD5E1]/90 bg-white px-3.5 py-2.5 sm:flex sm:items-center sm:gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
          <Activity className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
            Campaign Tracking
          </p>
          <p className="font-heading text-xs font-bold text-[#0A192F]">
            Lead-Ready Funnels
          </p>
        </div>
      </div>

      {/* Floating Card 2: Bottom-Left Reporting */}
      <div className="animate-float-delayed shadow-card absolute -left-3 -bottom-2 hidden rounded-xl border border-[#CBD5E1]/90 bg-white px-3.5 py-2.5 sm:flex sm:items-center sm:gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A192F] text-white">
          <TrendingUp className="h-4 w-4 text-blue-300" aria-hidden="true" />
        </span>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
            Clear Reporting
          </p>
          <p className="font-heading text-xs font-bold text-[#0A192F]">
            KPI-Aligned Reviews
          </p>
        </div>
      </div>
    </div>
  );
}
