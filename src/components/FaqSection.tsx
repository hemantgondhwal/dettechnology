"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/content";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="border-y border-[#CBD5E1]/80 bg-[#F8FAFC] py-9 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Frequently Asked Questions
          </p>
          <h2 className="mt-2.5 font-heading text-3xl font-extrabold tracking-tight text-[#0A192F] sm:text-4xl">
            Everything You Should Know Before Getting Started
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-[#475569]">
            Clear answers about our digital marketing services, campaign
            timelines, pricing approach, and consultation process.
          </p>
        </div>

        <div className="mt-6 space-y-2.5 sm:mt-10 sm:space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-trigger-${idx}`;

            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                  isOpen
                    ? "border-[#2563EB]/50 shadow-card-hover ring-1 ring-[#2563EB]/10"
                    : "border-[#CBD5E1]/90 shadow-card hover:border-[#2563EB]/35"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleIndex(idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="font-heading text-[15px] font-bold text-[#0A192F] sm:text-base">
                      {item.question}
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
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="border-t border-[#CBD5E1]/65 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-[#475569] sm:px-6 sm:text-[15px]"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
