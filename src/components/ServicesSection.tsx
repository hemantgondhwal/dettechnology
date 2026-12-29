"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { SERVICES } from "@/lib/content";
import { ServiceCreativeBanner } from "./ServiceCreativeBanner";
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
      className="border-b border-[#CBD5E1]/80 bg-[#F8FAFC] py-9 sm:py-16 lg:py-20"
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
        <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-11 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#CBD5E1]/90 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/50 hover:shadow-card-hover"
            >
              {/* Full-bleed branded creative banner matching each service's color theme */}
              <ServiceCreativeBanner
                serviceId={service.id}
                accentNote={service.accentNote}
              />

              <div className="flex flex-1 flex-col p-6">
              <h3 className="font-heading text-[18px] font-bold leading-snug text-[#0A192F]">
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

              <div className="mt-5 grid grid-cols-2 gap-3 pt-1">
                <Link
                  href={`/services/${service.id}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#2563EB]/40 bg-white px-4 py-2.5 text-sm font-semibold text-[#2563EB] shadow-sm transition-all hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
                >
                  <span>Learn More</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    handleServiceClick(
                      service.formOption,
                      `Enquire About ${service.shortTitle}`,
                    )
                  }
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_16px_-6px_rgba(37,99,235,0.6)] transition-all hover:bg-[#1D4ED8] hover:-translate-y-0.5 active:translate-y-0"
                >
                  Get Quote
                </button>
              </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Advisory Banner */}
        <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#CBD5E1]/90 bg-white p-5 shadow-card sm:mt-10 sm:gap-5 sm:p-8 lg:flex-row lg:items-center">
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
