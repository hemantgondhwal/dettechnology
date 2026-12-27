"use client";

import React from "react";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { SERVICES } from "@/lib/content";
import { ServiceIcon } from "./ServiceIcon";
import { trackConversionEvent } from "@/lib/analytics";
import { useLeadModal } from "./LeadModalProvider";

interface ServicesSectionProps {
  onSelectService?: (serviceOption: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { openLeadModal } = useLeadModal();

  const handleServiceClick = (formOption: string, heading: string) => {
    trackConversionEvent({
      event: "cta_click",
      label: `service_learn_more_${formOption}`,
      service: formOption,
    });
    if (onSelectService) {
      onSelectService(formOption);
    }
    openLeadModal({
      service: formOption,
      heading,
      subheading:
        "Tell us a bit about your business and we'll share how this service can support your growth goals.",
      source: `service_modal_${formOption}`,
    });
  };

  return (
    <section
      id="services"
      className="border-b border-[#CBD5E1]/80 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            What We Do
          </p>
          <h2 className="mt-2.5 font-heading text-3xl font-extrabold tracking-tight text-[#0A192F] sm:text-4xl">
            Full-Stack Digital Marketing &amp; Creative Services
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-[17px]">
            Everything your business needs to attract customers, increase
            visibility, and generate consistent online growth — under one roof.
          </p>
        </div>

        {/* 9 Service Cards Grid: 3x3 desktop / 2 tablet / 1 mobile */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#CBD5E1]/90 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/50 hover:shadow-card-hover"
            >
              {/* Subtle top blue accent line (always crisp, brightens on hover) */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#2563EB]/25 via-[#2563EB]/45 to-[#1D4ED8]/25 transition-all duration-300 group-hover:from-[#2563EB] group-hover:via-[#2563EB] group-hover:to-[#1D4ED8]"
              />

              <div className="flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2563EB]/15 bg-[#EFF6FF] text-[#2563EB] shadow-[0_2px_6px_-2px_rgba(37,99,235,0.2)] transition-all duration-300 group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white">
                  <ServiceIcon name={service.icon} className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-[#CBD5E1]/80 bg-[#F8FAFC] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  {service.accentNote}
                </span>
              </div>

              <h3 className="mt-5 font-heading text-[18px] font-bold leading-snug text-[#0A192F]">
                {service.title}
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#475569]">
                {service.description}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-[#CBD5E1]/65 pt-4">
                {service.deliverables.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-xs font-medium text-slate-600"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() =>
                  handleServiceClick(
                    service.formOption,
                    `Enquire About ${service.shortTitle}`,
                  )
                }
                className="mt-5 inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
              >
                <span>Learn More</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </article>
          ))}
        </div>

        {/* Bottom Advisory Banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#CBD5E1]/90 bg-white p-6 shadow-card sm:p-8 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] sm:flex">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-[#0A192F]">
                Not Sure Which Service Your Business Needs?
              </h3>
              <p className="mt-1 text-sm text-[#475569] sm:text-[15px]">
                Let&apos;s identify the right digital growth strategy for your
                business.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              handleServiceClick(
                "Complete Digital Marketing",
                "Get a Free Consultation",
              )
            }
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-[#0A192F] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#2563EB]"
          >
            <span>Get a Free Consultation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
