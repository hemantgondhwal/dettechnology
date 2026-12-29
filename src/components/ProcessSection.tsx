import React from "react";
import { PROCESS_STEPS } from "@/lib/content";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-white py-9 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            Our Process
          </p>
          <h2 className="mt-2.5 font-heading text-3xl font-extrabold tracking-tight text-[#0A192F] sm:text-4xl">
            A Clear Process. A Smarter Growth Strategy.
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#475569]">
            A structured four-step workflow designed to eliminate guesswork and
            keep every campaign aligned with measurable business objectives.
          </p>
        </div>

        {/* Desktop Horizontal / Mobile Vertical Timeline */}
        <div className="relative mt-7 sm:mt-12">
          {/* Desktop horizontal connecting line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-7 hidden h-[2px] bg-gradient-to-r from-[#2563EB]/25 via-[#2563EB] to-[#2563EB]/25 lg:block"
          />

          {/* Mobile vertical connecting line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-[27px] top-10 w-[2px] bg-gradient-to-b from-[#2563EB] via-[#2563EB]/50 to-[#2563EB]/15 lg:hidden"
          />

          <ol className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-7">
            {PROCESS_STEPS.map((item) => (
              <li
                key={item.number}
                className="relative flex flex-row items-start gap-5 lg:flex-col lg:items-center lg:text-center"
              >
                {/* Numbered Blue Circle */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#2563EB] font-heading text-base font-extrabold text-white shadow-[0_8px_22px_-4px_rgba(37,99,235,0.55)] ring-4 ring-[#EFF6FF]">
                  {item.number}
                </div>

                {/* Card Body */}
                <div className="flex-1 rounded-2xl border border-[#CBD5E1]/90 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2563EB]/45 hover:shadow-card-hover lg:mt-3 lg:w-full">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                    {item.step}
                  </p>
                  <h3 className="mt-1.5 font-heading text-lg font-bold text-[#0A192F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
